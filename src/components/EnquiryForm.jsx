import { useState } from 'react'
import { levels } from '../data/site.js'

const empty = { parent: '', phone: '', child: '', level: levels[0].name, message: '' }

export default function EnquiryForm() {
  const [form, setForm] = useState(empty)
  const [done, setDone] = useState(false)
  const field = (name) => ({
    id: name,
    name,
    value: form[name],
    onChange: (e) => {
      setDone(false)
      setForm({ ...form, [name]: e.target.value })
    },
  })

  // TODO: connect to an email or form service. Until then nothing is sent.
  function submit(e) {
    e.preventDefault()
    setDone(true)
  }

  return (
    <form onSubmit={submit}>
      <label htmlFor="parent">Your name<input {...field('parent')} autoComplete="name" required /></label>
      <label htmlFor="phone">Phone number<input {...field('phone')} type="tel" autoComplete="tel" pattern="[0-9+ ]{9,16}" title="Use digits, spaces and + only" required /></label>
      <label htmlFor="child">Child’s age<input {...field('child')} type="number" min="2" max="18" required /></label>
      <label htmlFor="level">Level
        <select {...field('level')}>{levels.map((l) => <option key={l.name}>{l.name}</option>)}</select>
      </label>
      <label htmlFor="message" className="wide">Your question<textarea {...field('message')} rows="4" /></label>
      <button className="btn">Send enquiry</button>
      <p role="status">{done && 'The form works, but this sample is not connected yet, so nothing was sent.'}</p>
    </form>
  )
}
