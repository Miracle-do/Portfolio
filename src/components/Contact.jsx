import { useEffect, useState } from 'react'
import { ArrowUpRight, Clock, Languages, Mail, MapPin, MessageSquare, Pin, Send, User } from 'lucide-react'
import Reveal from './Reveal'
import { GithubIcon, WhatsappIcon } from './Icons'
import { useLang } from '../i18n'

const WHATSAPP = '2290190821282'
const EMAIL = 'miraclelohounme@gmail.com'

function LocalTime({ lang }) {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const id = setInterval(() => setNow(new Date()), 15000)
    return () => clearInterval(id)
  }, [])
  return new Intl.DateTimeFormat(lang, { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Porto-Novo' }).format(now)
}

export default function Contact() {
  const { t, lang } = useLang()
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
      <div className="container">
        <Reveal className="sectiontitle">
          <h2>
            <span className="t1">{t('contact.title')}</span> <span className="t2">{t('contact.titleGrad')}</span>
          </h2>
          <p className="sectiontitle__sub">{t('contact.lead')}</p>
        </Reveal>

        <div className="contact__grid">
          <Reveal className="contact__col">
            <form className="gcard form" onSubmit={submit}>
              <header className="gcard__head">
                <span className="gcard__ico gcard__ico--teal"><Send size={16} /></span>
                <div>
                  <h3>{t('contact.formTitle')}</h3>
                  <p>{t('contact.formSub')}</p>
                </div>
              </header>
              <label className="field">
                <User size={15} />
                <input value={form.name} onChange={set('name')} placeholder={t('contact.namePh')} aria-label={t('contact.name')} required />
              </label>
              <label className="field">
                <Mail size={15} />
                <select value={form.type} onChange={set('type')} aria-label={t('contact.type')}>
                  {types.map((label, i) => <option key={i} value={i}>{label}</option>)}
                </select>
              </label>
              <label className="field field--area">
                <MessageSquare size={15} />
                <textarea value={form.message} onChange={set('message')} rows={5} placeholder={t('contact.messagePh')} aria-label={t('contact.message')} required />
              </label>
              <button className="btn-grad" type="submit">
                <WhatsappIcon width="16" height="16" /> {t('contact.send')}
              </button>
              <p className="form__note">{t('contact.note')}</p>
            </form>

            <div className="divider"><span>{t('contact.or')}</span></div>

            <div className="gcard connect">
              <h3>{t('contact.connect')}</h3>
              <a className="connect__link connect__link--gh" href="https://github.com/Miracle-do" target="_blank" rel="noreferrer">
                <GithubIcon /> <span><b>GitHub</b><small>{t('contact.githubLabel')}</small></span>
              </a>
              <a className="connect__link connect__link--wa" href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer">
                <WhatsappIcon /> <span><b>WhatsApp</b><small>{t('contact.whatsappLabel')}</small></span>
              </a>
              <a className="connect__link connect__link--mail" href={`mailto:${EMAIL}`}>
                <Mail size={18} /> <span><b>Email</b><small>{EMAIL}</small></span>
              </a>
            </div>
          </Reveal>

          <Reveal className="contact__col" delay={0.1}>
            <div className="gcard avail">
              <header className="gcard__head">
                <span className="gcard__ico gcard__ico--blue"><Clock size={16} /></span>
                <div>
                  <h3>{t('contact.statusTitle')}</h3>
                  <p>{t('contact.connectSub')}</p>
                </div>
              </header>
              <p className="avail__open"><i className="dot" /> {t('contact.statusOpen')}</p>
              <ul className="avail__list">
                <li><MapPin size={15} /> {t('contact.statusPlace')}</li>
                <li><Clock size={15} /> {t('contact.statusTime')} : <b><LocalTime lang={lang} /></b></li>
                <li><Languages size={15} /> {t('contact.statusLang')}</li>
              </ul>
            </div>

            <div className="gcard pinned">
              <span className="pinned__tag"><Pin size={12} /> {t('contact.pinned')}</span>
              <p>{t('contact.pinnedText')}</p>
              <a className="btn-glass" href="https://github.com/Miracle-do/Portfolio" target="_blank" rel="noreferrer">
                <GithubIcon width="14" height="14" /> {t('contact.star')} <ArrowUpRight size={14} />
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
