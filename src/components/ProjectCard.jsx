import { useState } from 'react'
import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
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
      className="pcard"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.3 }}
      onMouseEnter={arm}
      onFocus={arm}
      style={{ '--accent': project.accent }}
    >
      <div
        className="pcard__media"
        role="button"
        tabIndex={0}
        aria-label={t('projects.openProject', { title: project.title })}
        onClick={() => onOpen(project)}
        onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), onOpen(project))}
      >
        <Poster project={project} withShot />
        {armed && (
          <div className="pcard__live">
            <LiveFrame url={project.live} title={t('projects.previewOf', { title: project.title })} device={device} height={260} interactive={false} />
          </div>
        )}
        <span className="pcard__shade" />
        <div className="pcard__text">
          <h3>{project.title}</h3>
          <p>{project.tagline}</p>
        </div>
        <span className="pcard__open" aria-hidden="true"><ExternalLink size={15} /></span>
        <div className="pcard__foot">
          <span className={`status status--${project.online ? 'live' : 'wip'}`}><i /> {project.statusLabel}</span>
          <ul className="tags">
            {project.stack.slice(0, 3).map((s) => (
              <li key={s}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </motion.article>
  )
}
