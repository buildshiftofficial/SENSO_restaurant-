export function validate(body, now = new Date()) {
  const s = k => String(body?.[k] ?? '').trim()
  const d = { name: s('name'), email: s('email'), phone: s('phone'), date: s('date'), time: s('time'), guests: Number(body?.guests), requests: s('requests') }
  const errors = {}
  const ist = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata', dateStyle: 'short', timeStyle: 'short' }).format(now)
  if (d.name.length < 2 || d.name.length > 100) errors.name = 'Enter your name.'
  if (d.email.length > 200 || !/^\S+@\S+\.\S+$/.test(d.email)) errors.email = 'Enter a valid email address.'
  const digits = d.phone.replace(/\D/g, '').length
  if (d.phone.length > 30 || digits < 10 || digits > 15) errors.phone = 'Enter 10 to 15 digits.'
  const day = new Date(d.date + 'T12:00:00Z')
  if (!/^\d{4}-\d{2}-\d{2}$/.test(d.date) || isNaN(day) || day.toISOString().slice(0, 10) !== d.date || d.date < ist.slice(0, 10)) errors.date = 'Choose today or a later date.'
  else if (day.getUTCDay() === 1) errors.date = 'We are closed on Mondays.'
  if (!/^(18|19|20|21):(00|30)$/.test(d.time)) errors.time = 'Choose a time.'
  else if (`${d.date} ${d.time}` <= ist) errors.time = 'That time has passed.'
  if (!Number.isInteger(d.guests) || d.guests < 1 || d.guests > 16) errors.guests = 'Choose 1 to 16 guests.'
  if (d.requests.length > 500) errors.requests = 'Keep this under 500 characters.'
  return { data: d, errors }
}
