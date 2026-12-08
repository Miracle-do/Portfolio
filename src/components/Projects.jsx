import { useCallback, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import Reveal from './Reveal'
import Icon from './Icon'
import TechIcon from './TechIcon'
import ProjectCard from './ProjectCard'
import ProjectModal from './ProjectModal'
import { CATEGORY_IDS } from '../data/projects'
import { stackGroups } from '../data/stack'
import { useLang } from '../i18n'

const TABS = [
  ['projects', 'Code'],
  ['experience', 'Briefcase'],
  ['journey', 'Award'],
  ['stack', 'Layers'],
]

export default function Projects() {
  const { t, projects } = useLang()
  const [tab, setTab] = useState('projects')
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
    <section id="projects" className="section showcase">
      <div className="container">
        <Reveal className="sectiontitle">
          <h2>
            <span className="t1">{t('showcase.title')}</span> <span className="t2">{t('showcase.titleB')}</span>
          </h2>
        </Reveal>

        <Reveal delay={0.05}>
          <div className="tabs3" role="tablist" aria-label={t('showcase.title')}>
            {TABS.map(([id, icon]) => (
              <button key={id} role="tab" aria-selected={tab === id} className={tab === id ? 'is-active' : ''} onClick={() => setTab(id)}>
                <Icon name={icon} size={17} />
                <span>{t(`showcase.tabs.${id}`)}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <div className="showcase__panel">
          <AnimatePresence mode="wait">
            {tab === 'projects' && (
              <motion.div key="projects" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                <p className="showcase__sub">{t('projects.allSub')}</p>
                <div className="filters" role="tablist" aria-label={t('projects.filterLabel')}>
                  {CATEGORY_IDS.map((id) => (
                    <button key={id} role="tab" aria-selected={cat === id} className={cat === id ? 'is-active' : ''} onClick={() => setCat(id)}>
                      {t(`projects.categories.${id}`)} <small>{counts[id] || 0}</small>
                    </button>
                  ))}
                </div>
                <motion.div layout className="pgrid">
                  <AnimatePresence mode="popLayout">
                    {list.map((p) => (
                      <ProjectCard key={p.id} project={p} onOpen={(proj) => setOpenId(proj.id)} />
                    ))}
                  </AnimatePresence>
                </motion.div>
              </motion.div>
            )}

            {tab === 'experience' && (
              <motion.ol key="experience" className="xlist" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                {t('showcase.experience').map((x) => (
                  <li key={x.org} className="xcard">
                    <div className="xcard__head">
                      <div>
                        <h3>{x.org}</h3>
                        <p className="xcard__role">{x.role}</p>
                      </div>
                      <span className="xcard__period">{x.period}</span>
                    </div>
                    <p className="xcard__place">{x.place}</p>
                    <ul>
                      {x.bullets.map((b) => (
                        <li key={b}>{b}</li>
                      ))}
                    </ul>
                  </li>
                ))}
              </motion.ol>
            )}

            {tab === 'journey' && (
              <motion.ol key="journey" className="jgrid" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                {t('showcase.journey').map((j) => (
                  <li key={j.title} className="jcard">
                    <span className="jcard__icon"><Icon name={j.icon} size={20} /></span>
                    <h3>{j.title}</h3>
                    <p>{j.text}</p>
                  </li>
                ))}
              </motion.ol>
            )}

            {tab === 'stack' && (
              <motion.div key="stack" className="stack" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                {stackGroups.map((g) => (
                  <div key={g.id} className="stack__group">
                    <h3>{t(`showcase.groups.${g.id}`)}</h3>
                    <ul>
                      {g.items.map((it) => {
                        const name = it.nameKey ? t(it.nameKey) : it.name
                        return (
                          <li key={name} className="tile">
                            <TechIcon icon={it.icon} size={30} />
                            <span>{name}</span>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <ProjectModal project={current} onClose={close} onPrev={prev} onNext={next} />
    </section>
  )
}
