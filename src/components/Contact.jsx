import { useState } from 'react'
import { Mail, Send } from 'lucide-react'
import Reveal from './Reveal'
import { GithubIcon, WhatsappIcon } from './Icons'
import { useLang } from '../i18n'

const WHATSAPP = '2290190821282'
const EMAIL = 'miraclelohounme@gmail.com'

export default function Contact() {
  const { t } = useLang()
  const types = t('contact.types')
  const [form, setForm] = useState({ name: '', type: 0, message: '' }) // type = index : reste valable si on change de langue
  const set = (k) => (e) => setForm({ ...form, [k]: k === 'type' ? Number(e.target.value) : e.target.value })

  const text = t('contact.waText', { name: form.name || '…', type: types[form.type], message: form.message })
  const submit = (e) => {
    e.preventDefault()
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
  }

  return (
    <section id="contact" className="section contact">
      <div className="container contact__inner">
        <Reveal>
          <p className="eyebrow">{t('contact.eyebrow')}</p>
          <h2>{t('contact.title')} <span className="grad">{t('contact.titleGrad')}</span></h2>
          <p className="lead">{t('contact.lead')}</p>
          <div className="contact__links">
            <a href={`mailto:${EMAIL}`}><Mail size={18} /> {EMAIL}</a>
            <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer"><WhatsappIcon /> WhatsApp</a>
            <a href="https://github.com/Miracle-do" target="_blank" rel="noreferrer"><GithubIcon /> GitHub</a>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <form className="form" onSubmit={submit}>
            <label>
              {t('contact.name')}
              <input value={form.name} onChange={set('name')} placeholder={t('contact.namePh')} required />
            </label>
            <label>
              {t('contact.type')}
              <select value={form.type} onChange={set('type')}>
                {types.map((label, i) => <option key={i} value={i}>{label}</option>)}
              </select>
            </label>
            <label>
              {t('contact.message')}
              <textarea value={form.message} onChange={set('message')} rows={5} placeholder={t('contact.messagePh')} required />
            </label>
            <button className="btn btn--light" type="submit">
              {t('contact.send')} <Send size={16} />
            </button>
            <p className="form__note">{t('contact.note')}</p>
          </form>
        </Reveal>
      </div>
    </section>
  )
}
