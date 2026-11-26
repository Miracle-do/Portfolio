import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal'
import Showcase from './Showcase'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import { CATEGORIES, projects } from '../data/projects'

export default function Projects() {
  const [cat, setCat] = useState('all')
  const [openId, setOpenId] = useState(null)

  const list = useMemo(() => (cat === 'all' ? projects : projects.filter((p) => p.category === cat)), [cat])
  const counts = useMemo(() => {
    const c = { all: projects.length }
    projects.forEach((p) => (c[p.category] = (c[p.category] || 0) + 1))
    return c
  }, [])

  const index = list.findIndex((p) => p.id === openId)
  const current = index >= 0 ? list[index] : null
  const close = useCallback(() => setOpenId(null), [])
  const prev = useCallback(() => setOpenId(list[(index - 1 + list.length) % list.length].id), [list, index])
  const next = useCallback(() => setOpenId(list[(index + 1) % list.length].id), [list, index])

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Réalisations</p>
          <h2>Des projets que vous pouvez <span className="grad">essayer en direct</span></h2>
          <p className="lead">
            Chaque démo ci-dessous est le vrai site, affiché ici même. Change de format (ordinateur, tablette, mobile) et navigue comme sur le site d’origine.
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <Showcase />
        </Reveal>

        <Reveal className="subhead">
          <h3>Tous les projets</h3>
          <p>Survole une carte pour un aperçu en direct, clique pour ouvrir la démo complète.</p>
        </Reveal>

        <div className="filters" role="tablist" aria-label="Filtrer par catégorie">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              role="tab"
              aria-selected={cat === c.id}
              className={cat === c.id ? 'is-active' : ''}
              onClick={() => setCat(c.id)}
            >
              {c.label} <small>{counts[c.id] || 0}</small>
            </button>
          ))}
        </div>

        <motion.div layout className="grid">
          <AnimatePresence mode="popLayout">
            {list.map((p) => (
              <ProjectCard key={p.id} project={p} onOpen={(proj) => setOpenId(proj.id)} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      <ProjectModal project={current} onClose={close} onPrev={prev} onNext={next} />
    </section>
  )
}
