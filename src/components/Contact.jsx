import { useState } from 'react'

export default function Contact() {
  const [form, setForm] = useState({ name: '', company: '', email: '', message: '' })

  const update = field => e => setForm(f => ({ ...f, [field]: e.target.value }))

  const handleSubmit = e => {
    e.preventDefault()
    // Wire this up to your backend or a form service when ready.
    console.log('Contact form submitted:', form)
  }

  return (
    <section id="contact">
      <div className="wrap">
        <div className="contact-panel">
          <div>
            <p className="eyebrow" style={{ color: '#9fc2ac' }}>Get in touch</p>
            <h2>Let's talk about your next audit cycle</h2>
            <p className="intro">
              Whether you're evaluating CTRLgraph for your compliance program, exploring an
              advisory role, or just curious how the tracing works — we'd like to hear from you.
            </p>
            <div className="contact-detail">
              <div><span className="label">Email</span><span>hello@controlgraph.ai</span></div>
              <div><span className="label">Founders</span><span>Aly Olutimilehin &amp; Akin Taylor</span></div>
            </div>
          </div>
          <form onSubmit={handleSubmit}>
            <label className="sr-only" htmlFor="f-name">Name</label>
            <input type="text" id="f-name" placeholder="Name" autoComplete="name" value={form.name} onChange={update('name')} />
            <label className="sr-only" htmlFor="f-company">Company</label>
            <input type="text" id="f-company" placeholder="Company" autoComplete="organization" value={form.company} onChange={update('company')} />
            <label className="sr-only" htmlFor="f-email">Email</label>
            <input type="email" id="f-email" placeholder="Email" autoComplete="email" value={form.email} onChange={update('email')} />
            <label className="sr-only" htmlFor="f-message">What are you hoping to solve?</label>
            <textarea id="f-message" placeholder="What are you hoping to solve?" value={form.message} onChange={update('message')} />
            <button type="submit">Send message</button>
            <p className="form-note">This is a mockup form — no messages are sent yet.</p>
          </form>
        </div>
      </div>
    </section>
  )
}
