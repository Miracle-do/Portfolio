import { lazy, Suspense, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { Download, Eye, FolderOpen } from 'lucide-react'
import Reveal from './Reveal'
import Icon from './Icon'
import Counter from './Counter'
import CvModal from './CvModal'
import { useLang } from '../i18n'

const Robot3D = lazy(() => import('./Robot3D'))
const STAT_ICONS = ['Code', 'Globe', 'Rocket']

export default function About() {
  const { t, projects } = useLang()
  const robotRef = useRef(null)
  const [cvOpen, setCvOpen] = useState(false)
  const near = useInView(robotRef, { once: true, margin: '300px' })
  const live = projects.filter((p) => p.live).length
  const values = [projects.length, live, 2]

  return (
    <section id="about" className="about">
      <Reveal className="about__tag">
        <span>+ {t('about.tag')} +</span>
      </Reveal>

      <div className="container about__grid">
        <div className="about__robot" ref={robotRef}>
          {near && (
            <Suspense fallback={null}>
              <Robot3D waveOnLoad />
            </Suspense>
          )}
          <span className="about__robothint">{t('about.robotHint')}</span>
        </div>

        <Reveal className="about__text">
          <p className="hello">{t('about.hello')}</p>
          <h2 className="about__name">{t('about.name')}</h2>
          <p className="about__bio">{t('about.bio')}</p>
          <blockquote className="about__quote">{t('about.quote')}</blockquote>
          <div className="about__actions">
            <button type="button" className="btn-glass" onClick={() => setCvOpen(true)}>
              <Eye size={14} /> {t('about.cvView')}
            </button>
            <a className="btn-glass" href={`${import.meta.env.BASE_URL}CV_LOHOUNME_Miracle_Melvyn.pdf`} download>
              <Download size={14} /> {t('about.cv')}
            </a>
            <a className="btn-glass" href="#projects">
              <FolderOpen size={14} /> {t('about.viewProjects')}
            </a>
          </div>
        </Reveal>
      </div>

      <div className="container stats">
        {t('about.stats').map((s, i) => (
          <motion.div
            key={s.label}
            className="stat"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ delay: i * 0.1, duration: 0.6 }}
          >
            <span className="stat__icon"><Icon name={STAT_ICONS[i]} size={18} /></span>
            <strong className="stat__n"><Counter to={values[i]} /></strong>
            <span className="stat__label">{s.label}</span>
            <span className="stat__desc">{s.desc}</span>
          </motion.div>
        ))}
      </div>
      <CvModal open={cvOpen} onClose={() => setCvOpen(false)} />
    </section>
  )
}
