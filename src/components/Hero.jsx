import { lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'
import { projects } from '../data/projects'

// chargé à part : Three.js n'alourdit pas le premier affichage
const AiGlassField = lazy(() => import('./AiGlassField'))

const roles = ['Développeur full-stack', 'Fondateur de MIRACLE DIGITALE', 'Créateur de plateformes SaaS', 'Fondateur de DevFusion Squad']

const code = [
  ['const', ' miracle ', '=', ' {'],
  ['  role:', " 'Full-stack developer',"],
  ['  base:', " 'Cotonou, Bénin',"],
  ['  stack:', " ['React', 'Laravel',"],
  ['', "           'Node.js', 'PHP'],"],
  ['  studies:', " 'Réseaux informatiques',"],
  ['  founder:', " ['MIRACLE DIGITALE',"],
  ['', "            'DevFusion Squad'],"],
  ['  open:', ' true,'],
  ['}', ''],
]

export default function Hero() {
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
    const t = setInterval(() => setI((n) => (n + 1) % roles.length), 2600)
    return () => clearInterval(t)
  }, [])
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
            <i className="dot" /> Disponible pour de nouveaux projets
            <span className="badge__sep" />
            <MapPin size={13} /> Cotonou, Bénin
          </motion.span>

          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.6 }}>
            Je conçois des produits web <span className="grad">qui font la différence.</span>
          </motion.h1>

          <motion.div className="roles" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} aria-live="polite">
            <AnimatePresence mode="wait">
              <motion.span key={roles[i]} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}>
                {roles[i]}
              </motion.span>
            </AnimatePresence>
          </motion.div>

          <motion.p className="hero__sub" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.28, duration: 0.6 }}>
            Miracle LOHOUNME : développeur autodidacte et entrepreneur. Je transforme les idées en plateformes, sites et applications utilisés par de vraies entreprises.
          </motion.p>

          <motion.div className="hero__cta" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.36, duration: 0.6 }}>
            <a href="#projects" className="btn btn--light">Voir les démos en direct <ArrowRight size={16} /></a>
            <a href="#contact" className="btn btn--ghost">Démarrer un projet</a>
          </motion.div>

          <motion.dl className="hero__stats" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
            <div><dt>{projects.length}</dt><dd>projets réalisés</dd></div>
            <div><dt>{live}</dt><dd>démos en ligne</dd></div>
            <div><dt>2</dt><dd>structures fondées</dd></div>
          </motion.dl>
        </div>

        <motion.div className="codecard" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.7 }} aria-hidden="true">
          <div className="codecard__bar"><i /><i /><i /><span>miracle.js</span></div>
          <pre>
            {code.map((l, n) => (
              <div key={n}>
                <span className="ln">{n + 1}</span>
                {l.map((part, k) => (
                  <span key={k} className={k === 0 && part.endsWith(':') ? 'k' : part.includes("'") ? 's' : part === 'const' ? 'kw' : ''}>{part}</span>
                ))}
              </div>
            ))}
          </pre>
        </motion.div>
      </div>
    </section>
  )
}
