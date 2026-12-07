import { motion } from 'framer-motion'
import { Mail, Sparkles } from 'lucide-react'
import Lanyard from './Lanyard'
import Marquee from './Marquee'
import AiTiles from './AiTiles'
import { GithubIcon, WhatsappIcon } from './Icons'
import { useTypewriter } from '../hooks/useTypewriter'
import { useLang } from '../i18n'

const WHATSAPP = '2290190821282'
const EMAIL = 'miraclelohounme@gmail.com'

export default function Hero() {
  const { t } = useLang()
  const roles = t('hero.roles')
  const typed = useTypewriter(roles)

  return (
    <section id="top" className="hero">
      <AiTiles />
      <div className="container hero__inner">
        <div className="hero__copy">
          <motion.span className="toppill" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 3.9 }}>
            <Sparkles size={14} aria-hidden="true" /> {t('hero.pill')} <span aria-hidden="true">›</span>
          </motion.span>

          <motion.h1 className="neon-title" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 4, duration: 0.7 }}>
            {t('hero.welcome')}
          </motion.h1>

          <motion.p className="typed" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.2 }} aria-label={roles[0]}>
            <span aria-hidden="true">{typed}</span>
            <i className="caret" aria-hidden="true" />
          </motion.p>

          <motion.p className="hero__desc" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 4.35, duration: 0.6 }}>
            {t('hero.desc')}
          </motion.p>

          <motion.ul className="chips" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 4.5, duration: 0.6 }}>
            {t('hero.skills').map((s) => (
              <li key={s}>{s}</li>
            ))}
          </motion.ul>

          <motion.div className="socials" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 4.7 }}>
            <a href="https://github.com/Miracle-do" target="_blank" rel="noreferrer" aria-label="GitHub"><GithubIcon /></a>
            <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" aria-label="WhatsApp"><WhatsappIcon /></a>
            <a href={`mailto:${EMAIL}`} aria-label="Email"><Mail size={18} /></a>
          </motion.div>
        </div>
      </div>

      <div className="hero__lanyard">
        <Lanyard />
      </div>

      <Marquee />
    </section>
  )
}
