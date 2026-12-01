import { useState } from 'react'
import { motion } from 'framer-motion'
import { Maximize2, Hourglass } from 'lucide-react'
import LiveFrame from './LiveFrame'
import Poster from './Poster'
import { useLang } from '../i18n'

export default function ProjectCard({ project, onOpen }) {
  const { t } = useLang()
  const [armed, setArmed] = useState(false) // l'iframe n'est chargé qu'au premier survol
  const arm = () => project.live && setArmed(true)
  const device = project.device || 'desktop'

  return (
    <motion.article
      layout
      className="card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={arm}
      onFocus={arm}
      style={{ '--accent': project.accent }}
    >
      <div
        className="card__media"
        role="button"
        tabIndex={0}
        aria-label={t('projects.openProject', { title: project.title })}
        onClick={() => onOpen(project)}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpen(project))}
      >
        <Poster project={project} withShot />
        {armed && (
          <div className="card__live">
            <LiveFrame url={project.live} title={t('projects.previewOf', { title: project.title })} device={device} height={210} interactive={false} />
          </div>
        )}
        <div className="card__overlay">
          <span className="pill">
            {project.live ? <Maximize2 size={14} /> : <Hourglass size={14} />}
            {project.live ? t('projects.seeLive') : t('projects.seeDetails')}
          </span>
        </div>
        <span className={`status status--${project.online ? 'live' : 'wip'}`}>
          <i /> {project.statusLabel}
        </span>
      </div>

      <div className="card__body">
        <p className="card__cat">{t(`projects.categories.${project.category}`)}</p>
        <h3>{project.title}</h3>
        <p className="card__tagline">{project.tagline}</p>
        <ul className="tags">
          {project.stack.slice(0, 4).map((s) => (
            <li key={s}>{s}</li>
          ))}
          {project.stack.length > 4 && <li className="tags__more">+{project.stack.length - 4}</li>}
        </ul>
      </div>
    </motion.article>
  )
}
