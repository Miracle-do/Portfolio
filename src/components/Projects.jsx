import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal'
import Showcase from './Showcase'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import { CATEGORY_IDS } from '../data/projects'
import { useLang } from '../i18n'

export default function Projects() {
  const { t, projects } = useLang()
  const [cat, setCat] = useState('all')
  const [openId, setOpenId] = useState(null)

  const list = useMemo(() => (cat === 'all' ? projects : projects.filter((p) => p.category === cat)), [cat, projects])
  const counts = useMemo(() => {
    const c = { all: projects.length }
    projects.forEach((p) => (c[p.category] = (c[p.category] || 0) + 1))
    return c
  }, [projects])

  const index = list.findIndex((p) => p.id === openId)
  const current = index >= 0 ? list[index] : null
  const close = useCallback(() => setOpenId(null), [])
  const prev = useCallback(() => setOpenId(list[(index - 1 + list.length) % list.length].id), [list, index])
  const next = useCallback(() => setOpenId(list[(index + 1) % list.length].id), [list, index])

  return (
    <section id="projects" className="section">
      <div className="container">
        <Reveal>
          <p className="eyebrow">{t('projects.eyebrow')}</p>
          <h2>{t('projects.title')} <span className="grad">{t('projects.titleGrad')}</span></h2>
          <p className="lead">
            {t('projects.lead')}
          </p>
        </Reveal>

        <Reveal delay={0.05}>
          <Showcase />
        </Reveal>

        <Reveal className="subhead">
          <h3>{t('projects.allTitle')}</h3>
          <p>{t('projects.allSub')}</p>
        </Reveal>

        <div className="filters" role="tablist" aria-label={t('projects.filterLabel')}>
          {CATEGORY_IDS.map((id) => (
            <button
              key={id}
              role="tab"
              aria-selected={cat === id}
              className={cat === id ? 'is-active' : ''}
              onClick={() => setCat(id)}
            >
              {t(`projects.categories.${id}`)} <small>{counts[id] || 0}</small>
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
