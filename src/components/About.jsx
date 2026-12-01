import { useId, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Download } from 'lucide-react'
import Reveal from './Reveal'
import Icon from './Icon'
import Counter from './Counter'
import { useLang } from '../i18n'

export default function About() {
  const { t, projects } = useLang()
  const uid = useId()
  const [tab, setTab] = useState('journey')
  const skills = t('about.skills')
  const techCount = useMemo(() => new Set(skills.flatMap((g) => g.items)).size, [skills])
  const live = projects.filter((p) => p.live).length

  const stats = [
    { n: projects.length, label: t('about.statProjects') },
    { n: live, label: t('about.statLive') },
    { n: 2, label: t('about.statFounded') },
    { n: techCount, label: t('about.statTech'), suffix: '+' },
  ]

  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about">
          <Reveal>
            <p className="eyebrow">{t('about.eyebrow')}</p>
            <h2>{t('about.title')} <span className="grad">{t('about.titleGrad')}</span></h2>
            <p className="lead">{t('about.lead')}</p>
            <p>{t('about.p2')}</p>
            <a className="btn btn--ghost" href={`${import.meta.env.BASE_URL}CV_LOHOUNME_Miracle_Melvyn.pdf`} download>
              <Download size={16} /> {t('about.cv')}
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="tabs" role="tablist" aria-label={t('about.tabsLabel')}>
              {[['journey', t('about.tabJourney')], ['stack', t('about.tabStack')]].map(([id, label]) => (
                <button
                  key={id}
                  role="tab"
                  id={`${uid}-tab-${id}`}
                  aria-selected={tab === id}
                  aria-controls={`${uid}-panel`}
                  className={tab === id ? 'is-active' : ''}
                  onClick={() => setTab(id)}
                >
                  {label}
                </button>
              ))}
            </div>
            <div role="tabpanel" id={`${uid}-panel`} aria-labelledby={`${uid}-tab-${tab}`} className="tabpanel">
              <AnimatePresence mode="wait">
                {tab === 'journey' ? (
                  <motion.ol key="journey" className="journey" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                    {t('about.journey').map((j) => (
                      <li key={j.title}>
                        <span className="journey__icon"><Icon name={j.icon} size={18} /></span>
                        <div>
                          <h3>{j.title}</h3>
                          <p>{j.text}</p>
                        </div>
                      </li>
                    ))}
                  </motion.ol>
                ) : (
                  <motion.div key="stack" className="skills" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.25 }}>
                    {skills.map((g) => (
                      <div className="skill" key={g.group}>
                        <h4><Icon name={g.icon} size={17} /> {g.group}</h4>
                        <ul className="tags">
                          {g.items.map((s) => (
                            <li key={s}>{s}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        <Reveal className="counters">
          {stats.map((s) => (
            <div className="counter" key={s.label}>
              <strong><Counter to={s.n} suffix={s.suffix} /></strong>
              <span>{s.label}</span>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
