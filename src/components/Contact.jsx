import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import { FiSend, FiCheckCircle, FiMail } from 'react-icons/fi'
import SocialLinks from './SocialLinks'
import Reveal from './Reveal'

const SERVICE_ID           = import.meta.env.VITE_EMAILJS_SERVICE_ID
const TEMPLATE_ID          = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
const TEMPLATE_ID_REPLY    = import.meta.env.VITE_EMAILJS_TEMPLATE_ID_REPLY
const PUBLIC_KEY           = import.meta.env.VITE_EMAILJS_PUBLIC_KEY
const emailEnabled = Boolean(SERVICE_ID && TEMPLATE_ID && PUBLIC_KEY)
const contactAddress = 'mailto:kritichoubey1202@gmail.com'

function emailDraft({ name, email, message }) {
  const subject = encodeURIComponent('Portfolio message from ' + name)
  const body = encodeURIComponent(message + '\n\n' + name + '\n' + email)
  return contactAddress + '?subject=' + subject + '&body=' + body
}

export default function Contact() {
  const formRef = useRef(null)
  const [form, setForm] = useState({ name: '', email: '', message: '' })
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const handleChange = (e) =>
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!emailEnabled) {
      window.location.href = emailDraft(form)
      return
    }
    if (status === 'sending') return
    setStatus('sending')
    try {
      // Notify Kritika
      await emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
    } catch {
      setStatus('error')
      return
    }
    if (TEMPLATE_ID_REPLY) {
      // EmailJS permits one request per second. The original message has already arrived.
      await new Promise(resolve => setTimeout(resolve, 1100))
      try {
        await emailjs.send(SERVICE_ID, TEMPLATE_ID_REPLY, {
          name: form.name,
          email: form.email,
          reply_to: form.email,
        }, PUBLIC_KEY)
      } catch {
        console.warn('Email confirmation unavailable')
      }
    }
    setStatus('success')
    setForm({ name: '', email: '', message: '' })
  }

  return (
    <section id="connect" className="band">
      <Reveal className="wrap section-space split">
        <div>
          <h2>Let’s talk<span>.</span></h2>
          <p>Want to discuss a project, a new opportunity or how I built a tool? Send me a message.</p>
          <a className="text-link" href={contactAddress}>kritichoubey1202@gmail.com</a>
          <SocialLinks />
        </div>
        {status === 'success' ? (
          <div role="status">
            <FiCheckCircle size={36} />
            <h3>Message sent!</h3>
            <button className="text-link" onClick={() => setStatus('idle')}>Send another message</button>
          </div>
        ) : (
          <form ref={formRef} onSubmit={handleSubmit}>
            <label>Your name
              <input name="name" autoComplete="name" required readOnly={status === 'sending'} value={form.name} onChange={handleChange} />
            </label>
            <label>Your email
              <input name="email" type="email" autoComplete="email" required readOnly={status === 'sending'} value={form.email} onChange={handleChange} />
            </label>
            <label>Message
              <textarea name="message" rows={4} required readOnly={status === 'sending'} value={form.message} onChange={handleChange} />
            </label>
            {status === 'error' && (
              <p role="alert">The message couldn’t be sent. Please <a href={emailDraft(form)}>email me directly</a>.</p>
            )}
            <button className="button" disabled={status === 'sending'}>
              {emailEnabled ? (
                <>{status === 'sending' ? 'Sending…' : 'Send message'} <FiSend /></>
              ) : (
                <>Open email app <FiMail /></>
              )}
            </button>
          </form>
        )}
      </Reveal>
    </section>
  )
}
