import express from 'express'
import cors from 'cors'
import rateLimit from 'express-rate-limit'
import pg from 'pg'
import { readFile } from 'node:fs/promises'
import { validate } from './validate.js'

const { DATABASE_URL, FRONTEND_URL = 'http://localhost:5173', ADMIN_KEY, PORT = 4000 } = process.env
if (!DATABASE_URL) throw new Error('DATABASE_URL is not set')
const pool = new pg.Pool({ connectionString: DATABASE_URL })
pool.on('error', e => console.error('Database error', e.message))
await pool.query(await readFile(new URL('./schema.sql', import.meta.url), 'utf8'))

const app = express()
app.set('trust proxy', 1)
app.use(cors({ origin: FRONTEND_URL.split(',').map(u => u.trim().replace(/\/$/, '')) }))
app.use(express.json({ limit: '10kb' }))
app.get('/health', (req, res) => res.json({ ok: true }))

app.post('/api/reservations', rateLimit({ windowMs: 15 * 60 * 1000, limit: 10, message: { message: 'Too many requests. Try again in 15 minutes.' } }), async (req, res) => {
  const { data: d, errors } = validate(req.body)
  if (Object.keys(errors).length) return res.status(400).json({ message: 'Check the highlighted fields.', errors })
  try {
    const r = await pool.query('INSERT INTO reservations (name,email,phone,date,time,guests,requests) VALUES ($1,$2,$3,$4,$5,$6,$7) RETURNING id',
      [d.name, d.email, d.phone, d.date, d.time, d.guests, d.requests])
    res.status(201).json({ id: r.rows[0].id })
  } catch (e) {
    console.error(e.message)
    res.status(500).json({ message: 'The request could not be saved. Try again.' })
  }
})

app.get('/api/reservations', rateLimit({ windowMs: 15 * 60 * 1000, limit: 30 }), async (req, res) => {
  if (!ADMIN_KEY || req.get('x-admin-key') !== ADMIN_KEY) return res.status(401).json({ message: 'Unauthorised' })
  try {
    res.json((await pool.query('SELECT * FROM reservations ORDER BY id DESC LIMIT 100')).rows)
  } catch (e) {
    console.error(e.message)
    res.status(500).json({ message: 'Could not load requests.' })
  }
})
app.listen(PORT, () => console.log(`API on ${PORT}`))
