import { useState } from 'react'

const EMAIL = 'asthaankola1904@gmail.com'
const GITHUB = '#'   // paste your GitHub profile URL here
const LINKEDIN = '#' // paste your LinkedIn profile URL here

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState({})

  // One handler for all inputs (controlled inputs)
  const onChange = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = (e) => {
    e.preventDefault()
    const err = {}
    if (!form.name.trim()) err.name = 'Please enter your name.'
    if (!/^\S+@\S+\.\S+$/.test(form.email)) err.email = 'Please enter a valid email.'
    if (form.message.trim().length < 10) err.message = 'Message should be at least 10 characters.'
    setErrors(err)
    if (Object.keys(err).length === 0) {
      const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)
      window.location.href = `mailto:${EMAIL}?subject=Portfolio%20message&body=${body}`
    }
  }

  return (
    <section id="contact">
      <h2>Let’s build something together</h2>
      <p className="sub">I’m open to internships and entry-level roles. Send me a message and I’ll reply soon.</p>
      <form className="form" onSubmit={onSubmit} noValidate>
        <label>Name<input name="name" value={form.name} onChange={onChange} />
          {errors.name && <small role="alert">{errors.name}</small>}</label>
        <label>Email<input name="email" type="email" value={form.email} onChange={onChange} />
          {errors.email && <small role="alert">{errors.email}</small>}</label>
        <label>Message<textarea name="message" rows="4" value={form.message} onChange={onChange} />
          {errors.message && <small role="alert">{errors.message}</small>}</label>
        <button className="btn p" type="submit">Send message</button>
      </form>
      <p className="sub" style={{ marginTop: 24 }}>
        <a href={GITHUB} target="_blank" rel="noreferrer">GitHub</a> &nbsp;·&nbsp; <a href={LINKEDIN} target="_blank" rel="noreferrer">LinkedIn</a> &nbsp;·&nbsp; <a href="/astha_resume.pdf" target="_blank" rel="noreferrer">Résumé</a>
      </p>
    </section>
  )
}
