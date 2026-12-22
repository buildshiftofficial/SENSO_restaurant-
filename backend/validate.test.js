import test from 'node:test'
import assert from 'node:assert'
import { validate } from './validate.js'
const now = new Date('2026-12-23T06:00:00Z')
const ok = { name: 'Test Guest', email: 'a@example.com', phone: '9897000000', date: '2026-12-24', time: '19:00', guests: '2' }
test('accepts a valid request', () => assert.deepEqual(validate(ok, now).errors, {}))
test('rejects bad input', () => assert.deepEqual(Object.keys(validate({}, now).errors), ['name','email','phone','date','time','guests']))
test('rejects Mondays and impossible dates', () => {
  assert.ok(validate({ ...ok, date: '2026-12-28' }, now).errors.date)
  assert.ok(validate({ ...ok, date: '2027-02-30' }, now).errors.date)
})
