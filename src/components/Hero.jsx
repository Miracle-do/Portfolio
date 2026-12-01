import { lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'
import Badge3D from './Badge3D'
import { useLang } from '../i18n'

// chargé à part : Three.js n'alourdit pas le premier affichage
const AiGlassField = lazy(() => import('./AiGlassField'))

export default function Hero() {
  const { t, projects } = useLang()
  const roles = t('hero.roles')
  const [i, setI] = useState(0)
  const [field, setField] = useState(false)

  useEffect(() => {
    const run = () => setField(true)
    if ('requestIdleCallback' in window) {
      const id = window.requestIdleCallback(run, { timeout: 1200 })
      return () => window.cancelIdleCallback(id)
    }
    const id = setTimeout(run, 300)
    return () => clearTimeout(id)
  }, [])
  useEffect(() => {
    const timer = setInterval(() => setI((n) => (n + 1) % roles.length), 2600)
    return () => clearInterval(timer)
  }, [roles.length])
  const live = projects.filter((p) => p.live).length

  return (
    <section id="top" className="hero">
      <div className="hero__bg" aria-hidden="true">
        <span className="orb orb--a" />
        <span className="orb orb--b" />
        <span className="hero__grid" />
        {field && (
          <Suspense fallback={null}>
            <AiGlassField />
          </Suspense>
        )}
        <span className="hero__veil" />
      </div>
      <div className="container hero__inner">
        <div className="hero__copy">
          <motion.span className="badge" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <i className="dot" /> {t('hero.available')}
            <span className="badge__sep" />
            <MapPin size={13} /> {t('hero.location')}
          </motion.span>

          <motion.h1 className="neon" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.6 }}>
            {t('hero.welcome')}
          </motion.h1>

          <motion.div className="roles" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.span key={roles[i]} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                {roles[i]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p className="hero__tag" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.26, duration: 0.6 }}>
            {t('hero.tagline')} <span className="grad">{t('hero.taglineGrad')}</span>
          </motion.p>

          <motion.p className="hero__sub" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.6 }}>
            {t('hero.sub')}
          </motion.p>

          <motion.div className="hero__cta" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.36, duration: 0.6 }}>
            <a href="#projects" className="btn btn--light">{t('hero.ctaProjects')} <ArrowRight size={16} /></a>
            <a href="#contact" className="btn btn--ghost">{t('hero.ctaContact')}</a>
          </motion.div>

          <motion.dl className="hero__stats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <div><dt>{projects.length}</dt><dd>{t('hero.statProjects')}</dd></div>
            <div><dt>{live}</dt><dd>{t('hero.statLive')}</dd></div>
            <div><dt>2</dt><dd>{t('hero.statFounded')}</dd></div>
          </motion.dl>
        </div>

        <motion.div className="hero__badge" initial={{ opacity: 0, y: -30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <Badge3D />
        </motion.div>
      </div>
    </section>
  )
}
