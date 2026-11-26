import { useState } from 'react'
import { Mail, Send } from 'lucide-react'
import Reveal from './Reveal'
import { GithubIcon, WhatsappIcon } from './Icons'

const WHATSAPP = '2290190821282'
const EMAIL = 'miraclelohounme@gmail.com'
const TYPES = ['Site vitrine', 'Application web / SaaS', 'Présence digitale (logo, réseaux)', 'Autre']

export default function Contact() {
  const [form, setForm] = useState({ name: '', type: TYPES[0], message: '' })
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })

  const text = `Bonjour Miracle, je suis ${form.name || '…'}.\nProjet : ${form.type}.\n\n${form.message}`
  const submit = (e) => {
    e.preventDefault()
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  return (
    <section id="contact" className="section contact">
      <div className="container contact__inner">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2>Parlons de votre <span className="grad">projet</span></h2>
          <p className="lead">Décrivez votre besoin en quelques lignes : je vous réponds sous 24 h.</p>
          <div className="contact__links">
            <a href={`mailto:${EMAIL}`}><Mail size={18} /> {EMAIL}</a>
            <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer"><WhatsappIcon /> WhatsApp</a>
            <a href="https://github.com/Miracle-do" target="_blank" rel="noreferrer"><GithubIcon /> GitHub</a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form className="form" onSubmit={submit}>
            <label>
              Votre nom
              <input value={form.name} onChange={set('name')} placeholder="Nom et prénom" required />
            </label>
            <label>
              Type de projet
              <select value={form.type} onChange={set('type')}>
                {TYPES.map((t) => <option key={t}>{t}</option>)}
              </select>
            </label>
            <label>
              Votre message
              <textarea value={form.message} onChange={set('message')} rows={5} placeholder="Parlez-moi de votre activité et de ce que vous souhaitez réaliser…" required />
            </label>
            <button className="btn btn--light" type="submit">
              Envoyer via WhatsApp <Send size={16} />
            </button>
            <p className="form__note">Le message s’ouvre dans WhatsApp, prêt à être envoyé.</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
