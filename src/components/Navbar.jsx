import { useEffect, useState } from 'react'
import { motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import LangToggle from './LangToggle'
import { useLang } from '../i18n'

const LINKS = ['services', 'projects', 'about', 'process']

export default function Navbar() {
  const { t } = useLang()
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('')
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 })

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  useEffect(() => {
    const ids = [...LINKS, 'contact']
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) io.observe(el)
    })
    return () => io.disconnect()
  }, [])

  return (
    <header className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <motion.span className="nav__progress" style={{ scaleX: progress }} />
      <div className="container nav__inner">
        <a href="#top" className="nav__logo" aria-label={t('nav.home')}>
          <span className="nav__mark">M</span>
          <span>Miracle LOHOUNME</span>
        </a>
        <nav className={`nav__links ${open ? 'is-open' : ''}`}>
          {LINKS.map((id) => (
            <a key={id} href={`#${id}`} className={active === id ? 'is-active' : ''} onClick={() => setOpen(false)}>
              {t(`nav.${id}`)}
            </a>
          ))}
          <a href="#contact" className="btn btn--light btn--sm" onClick={() => setOpen(false)}>
            {t('nav.contact')} <ArrowUpRight size={15} />
          </a>
        </nav>
        <div className="nav__tools">
          <LangToggle />
          <button className="nav__toggle" onClick={() => setOpen(!open)} aria-label={t('nav.menu')} aria-expanded={open}>
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>
    </header>
  )
}
