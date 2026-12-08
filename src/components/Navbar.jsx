import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import LangToggle from './LangToggle'
import { useLang } from '../i18n'

const LEFT = [['top', 'home'], ['projects', 'projects'], ['services', 'services']]
const RIGHT = [['about', 'about'], ['contact', 'contact']]
const IDS = [...LEFT, ...RIGHT].map(([id]) => id)

export default function Navbar() {
  const { t } = useLang()
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('top')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  useEffect(() => {
    if (!open) return undefined
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    IDS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  const link = ([id, key]) => (
    <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''} onClick={() => setOpen(false)}>
      {t(`nav.${key}`)}
    </a>
  )

  return (
    <header className="nav">
      <div className="nav__bg" aria-hidden="true" />
      <svg className="nav__edge" viewBox="0 0 100 68" preserveAspectRatio="none" aria-hidden="true">
        <defs>
          <linearGradient id="navedge" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#8a7350" />
            <stop offset="0.35" stopColor="#c9a36a" />
            <stop offset="0.5" stopColor="#dcc08c" />
            <stop offset="0.65" stopColor="#c9a36a" />
            <stop offset="1" stopColor="#8a7350" />
          </linearGradient>
        </defs>
        <polyline points="0,58 33,58 38,67 62,67 67,58 100,58" fill="none" stroke="url(#navedge)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
      </svg>
      <motion.span className="nav__progress" style={{ scaleX: progress }} />

      <div className="container nav__row">
        <nav className="nav__side nav__side--l" aria-label="Primary">{LEFT.map(link)}</nav>

        <a href="#top" className="nav__brand" aria-label={t('nav.home')}>
          <span className="nav__mark">M</span>
          <span className="nav__brandtext">
            <strong>MIRACLE LOHOUNME</strong>
            <small>{t('nav.tagline')}</small>
          </span>
        </a>

        <div className="nav__side nav__side--r">
          {RIGHT.map(link)}
          <LangToggle />
        </div>

        <button type="button" className="nav__toggle" onClick={() => setOpen(!open)} aria-label={t('nav.menu')} aria-expanded={open}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <div className={`nav__panel ${open ? 'is-open' : ''}`}>
        {[...LEFT, ...RIGHT].map(link)}
        <LangToggle />
      </div>
    </header>
  )
}
