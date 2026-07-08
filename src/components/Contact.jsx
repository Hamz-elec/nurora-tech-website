import { useState } from 'react'
import { motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { contact } from '../data/content'
import { fadeUp, revealProps } from '../hooks/useScrollReveal'

const initialForm = { name: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState('idle') // idle | sending | sent

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setStatus('sending')
    // Remplacer par un appel API réel (ex: endpoint Make/n8n ou service d'emailing).
    setTimeout(() => {
      setStatus('sent')
      setForm(initialForm)
    }, 900)
  }

  return (
    <section id="contact" className="section container-px">
      <SectionHeading eyebrow={contact.eyebrow} title={contact.title} align="center" className="mx-auto" />

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-14 max-w-5xl mx-auto">
        <motion.form
          custom={0}
          variants={fadeUp}
          {...revealProps}
          onSubmit={handleSubmit}
          className="card p-8 flex flex-col gap-5"
        >
          <div className="flex flex-col gap-2">
            <label htmlFor="name" className="text-sm text-mist">Nom</label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={handleChange}
              placeholder="Votre nom"
              className="rounded-xl bg-ink-700/60 border border-line px-4 py-3 text-sm text-paper placeholder:text-mist/60 outline-none focus:border-accent-light transition-colors"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="email" className="text-sm text-mist">Email</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={handleChange}
              placeholder="vous@entreprise.com"
              className="rounded-xl bg-ink-700/60 border border-line px-4 py-3 text-sm text-paper placeholder:text-mist/60 outline-none focus:border-accent-light transition-colors"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label htmlFor="message" className="text-sm text-mist">Message</label>
            <textarea
              id="message"
              name="message"
              required
              rows={4}
              value={form.message}
              onChange={handleChange}
              placeholder="Parlez-nous de votre projet..."
              className="rounded-xl bg-ink-700/60 border border-line px-4 py-3 text-sm text-paper placeholder:text-mist/60 outline-none focus:border-accent-light transition-colors resize-none"
            />
          </div>

          <button type="submit" disabled={status === 'sending'} className="btn-primary mt-2 disabled:opacity-60">
            {status === 'sending' ? 'Envoi...' : status === 'sent' ? 'Envoyé ✓' : 'Envoyer'}
          </button>
        </motion.form>

        <motion.div
          custom={0.12}
          variants={fadeUp}
          {...revealProps}
          className="card p-8 flex flex-col justify-between gap-8 bg-gradient-to-br from-accent/10 to-transparent"
        >
          <div>
            <h3 className="text-h3 font-display font-semibold text-paper mb-3">
              {contact.calendly.title}
            </h3>
            <p className="text-mist text-sm leading-relaxed">{contact.calendly.description}</p>
          </div>
          <a
            href={contact.calendly.cta.href}
            target="_blank"
            rel="noreferrer"
            className="btn-secondary self-start"
          >
            {contact.calendly.cta.label}
          </a>
        </motion.div>
      </div>
    </section>
  )
}
