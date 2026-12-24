import { useEffect, useRef, useState } from 'react'

const TIMES = ['6:00 PM', '6:30 PM', '7:00 PM', '7:30 PM', '8:00 PM', '8:30 PM', '9:00 PM', '9:30 PM']
const MAX_GUESTS = 8
// Leave unset on the public demo: with no endpoint, nothing the visitor types leaves the page.
const ENDPOINT = import.meta.env.VITE_RESERVE_API

const EMPTY = { firstName: '', lastName: '', date: '', time: '7:00 PM', guests: 2, phone: '', notes: '' }

/** Today in Cairo as YYYY-MM-DD, whatever time zone the visitor is in. */
const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date())
const asDate = (iso) => new Date(`${iso}T12:00:00Z`)
const readable = (iso) => new Intl.DateTimeFormat('en-GB', { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' }).format(asDate(iso))

function dateProblem(iso) {
  if (!iso) return 'Choose a date.'
  if (iso < today()) return 'That date has passed. Choose today or later.'
  if (asDate(iso).getUTCDay() === 1) return 'We are closed on Mondays. Choose another day.'
  return ''
}

function problems(form) {
  const found = {}
  if (!form.firstName.trim()) found.firstName = 'Enter your first name.'
  if (!form.lastName.trim()) found.lastName = 'Enter your last name.'
  const date = dateProblem(form.date)
  if (date) found.date = date
  if (form.phone && !/^\+?[\d\s()-]{7,20}$/.test(form.phone.trim())) found.phone = 'Use digits, for example +20 100 000 0000.'
  return found
}

function Field({ label, name, error, children }) {
  return (
    <div className="input">
      <label htmlFor={name}>{label}</label>
      {children}
      {error && <p id={`${name}-error`} className="input-error">{error}</p>}
    </div>
  )
}

/** The table seen from above. A seat and a plate arrive for every guest. */
function TableView({ guests, booked }) {
  return (
    <svg viewBox="-250 -250 500 500" className="seating" role="img" aria-label={`A round table set for ${guests}`}>
      <defs>
        <radialGradient id="pool"><stop offset="0" stopColor="#FFCB4F" stopOpacity=".55" /><stop offset="1" stopColor="#FFCB4F" stopOpacity="0" /></radialGradient>
      </defs>
      <circle r="250" fill="url(#pool)" />
      {Array.from({ length: MAX_GUESTS }, (_, i) => {
        const here = i < guests
        const angle = here ? (360 / guests) * i : 360 - (360 / MAX_GUESTS)
        return (
          <g key={i} className="seat" style={{ transform: `rotate(${angle}deg)`, opacity: here ? 1 : 0 }}>
            <g className="seat-chair" style={{ transform: `translateY(${here ? 0 : -50}px)` }}>
              <path d="M-36 -168 C-36 -216 36 -216 36 -168 V-150 H-36Z" fill="#8E6CCB" />
              <path d="M-42 -176 C-42 -230 42 -230 42 -176" stroke="#BBA3E8" strokeWidth="11" fill="none" strokeLinecap="round" />
            </g>
          </g>
        )
      })}
      <circle cx="4" cy="8" r="160" fill="#120622" opacity=".5" />
      <circle r="160" fill="#F7B21B" />
      <circle r="150" fill="none" stroke="#E09A0C" strokeWidth="3" />
      {Array.from({ length: MAX_GUESTS }, (_, i) => {
        const here = i < guests
        const angle = here ? (360 / guests) * i : 360 - (360 / MAX_GUESTS)
        return (
          <g key={i} className="seat" style={{ transform: `rotate(${angle}deg)`, opacity: here ? 1 : 0 }}>
            <g className="seat-chair" style={{ transform: `translateY(${here ? 0 : -50}px)` }}>
              <g className="seat-chair" style={{ transform: `translateY(-112px) scale(${guests > 6 ? 0.76 : 1})` }}>
                <circle r="34" fill="#FFF" /><circle r="25" fill="#F1EBFA" />
                <path d="M-43 -20 V20 M43 -20 V20" stroke="#3B1A63" strokeWidth="4" strokeLinecap="round" />
              </g>
            </g>
          </g>
        )
      })}
      <g className={`centre ${booked ? 'is-booked' : ''}`}>
        {[0, 60, 120, 180, 240, 300].map((a) => (
          <path key={a} className="centre-petal" style={{ '--turn': `${a}deg` }} d="M0 0 C-20 -14 -20 -42 0 -54 C20 -42 20 -14 0 0Z" fill={a % 120 ? '#BBA3E8' : '#8E6CCB'} />
        ))}
        <circle r="7" fill="#FFD23F" />
        <path d="M0 0 C-4 -14 -16 -18 -24 -28 M0 0 C14 -4 20 -14 32 -10 M0 0 C-2 14 6 22 2 34" stroke="#C92614" strokeWidth="5" fill="none" strokeLinecap="round" />
      </g>
    </svg>
  )
}

export default function Reservation() {
  const [form, setForm] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // idle | sending | booked | failed
  const formRef = useRef(null)
  const doneRef = useRef(null)
  const viewRef = useRef(null)
  const wasBooked = useRef(false)

  useEffect(() => {
    if (status === 'booked') {
      doneRef.current.focus({ preventScroll: true })
      // On phones the table is above the form; bring it back so the visitor sees it set.
      if (window.innerWidth < 900) viewRef.current.scrollIntoView()
    }
    if (status === 'idle' && wasBooked.current) formRef.current.elements.firstName.focus()
    wasBooked.current = status === 'booked'
  }, [status])

  const set = (name, value) => {
    const next = { ...form, [name]: value }
    setForm(next)
    // Clear or update a message as the visitor fixes it; a bad date is worth saying at once.
    if (errors[name] || name === 'date') setErrors({ ...errors, [name]: problems(next)[name] })
  }
  const bind = (name) => ({
    id: name,
    name,
    value: form[name],
    onChange: (e) => set(name, e.target.value),
    'aria-invalid': errors[name] ? true : undefined,
    'aria-describedby': errors[name] ? `${name}-error` : undefined,
  })

  const submit = async (e) => {
    e.preventDefault()
    const found = problems(form)
    setErrors(found)
    const first = Object.keys(found)[0]
    if (first) { formRef.current.elements[first].focus(); return }

    setStatus('sending')
    try {
      if (ENDPOINT) {
        const res = await fetch(ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(form),
        })
        if (!res.ok) throw new Error(`Reservation API answered ${res.status}`)
      } else {
        await new Promise((done) => setTimeout(done, 700))
      }
      setStatus('booked')
    } catch {
      setStatus('failed')
    }
  }

  const people = form.guests === 1 ? '1 guest' : `${form.guests} guests`

  return (
    <section id="reserve" className="reserve">
      <div ref={viewRef} className="reserve-view"><TableView guests={form.guests} booked={status === 'booked'} /></div>

      <div className="reserve-main">
        {status === 'booked' ? (
          <div className="booked" ref={doneRef} tabIndex={-1} role="status">
            <h2>Your table is set, {form.firstName.trim()}</h2>
            <p className="booked-line">{people}, {readable(form.date)} at {form.time}.</p>
            {!ENDPOINT && <p>This is a demo, so no table was booked and nothing you typed was sent or saved.</p>}
            <button type="button" className="button" onClick={() => { setForm(EMPTY); setErrors({}); setStatus('idle') }}>Make another reservation</button>
          </div>
        ) : (
          <>
            <h2>Reserve a table</h2>
            <form ref={formRef} onSubmit={submit} noValidate>
              <div className="input">
                <span id="guests-label" className="input-label">Guests</span>
                <div className="stepper" role="group" aria-labelledby="guests-label">
                  <button type="button" aria-label="One guest fewer" disabled={form.guests === 1} onClick={() => set('guests', form.guests - 1)}>−</button>
                  <output aria-live="polite">{form.guests}</output>
                  <button type="button" aria-label="One guest more" disabled={form.guests === MAX_GUESTS} onClick={() => set('guests', form.guests + 1)}>+</button>
                  {form.guests === MAX_GUESTS && <p>For a larger party, call us.</p>}
                </div>
              </div>
              <Field label="Date" name="date" error={errors.date}><input type="date" min={today()} required {...bind('date')} /></Field>
              <Field label="Time" name="time"><select {...bind('time')}>{TIMES.map((t) => <option key={t}>{t}</option>)}</select></Field>
              <Field label="First name" name="firstName" error={errors.firstName}><input autoComplete="given-name" required {...bind('firstName')} /></Field>
              <Field label="Last name" name="lastName" error={errors.lastName}><input autoComplete="family-name" required {...bind('lastName')} /></Field>
              <Field label="Phone (optional)" name="phone" error={errors.phone}><input type="tel" autoComplete="tel" {...bind('phone')} /></Field>
              <Field label="Notes (optional)" name="notes"><input placeholder="Allergies, a birthday" {...bind('notes')} /></Field>
              {status === 'failed' && <p className="input-error form-error" role="alert">The reservation did not go through. Check your connection and try again.</p>}
              <button type="submit" className="button" disabled={status === 'sending'}>{status === 'sending' ? 'Setting your table' : 'Reserve this table'}</button>
            </form>
          </>
        )}

        <dl className="visit">
          <div><dt>Open</dt><dd>Tuesday to Sunday, 6:00 PM to 11:30 PM<br />Closed on Mondays</dd></div>
          <div><dt>Find us</dt><dd>15 Nile Corniche, Zamalek, Cairo</dd></div>
          <div><dt>Call or write</dt><dd>+20 2 0000 0000<br />hello@saffron.example</dd></div>
        </dl>
      </div>
    </section>
  )
}
