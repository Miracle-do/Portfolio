import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, Check, X } from 'lucide-react'
import LiveFrame from './LiveFrame'
import FrameToolbar from './FrameToolbar'
import Poster from './Poster'
import Icon from './Icon'
import { useMediaQuery } from '../hooks/useMediaQuery'
import { CATEGORY_LABEL } from '../data/projects'

function Demo({ project }) {
  const [device, setDevice] = useState(project.device || 'desktop')
  const [reload, setReload] = useState(0)
  const narrow = useMediaQuery('(max-width: 639px)')
  const short = useMediaQuery('(max-height: 700px)')
  const shown = narrow ? 'mobile' : device
  const height = narrow ? 440 : short ? 380 : 500
  return (
    <>
      <div className="browser">
        <FrameToolbar url={project.live} device={shown} onDevice={setDevice} onReload={() => setReload((n) => n + 1)} />
        <LiveFrame
          url={project.live}
          title={`Démo ${project.title}`}
          device={shown}
          height={height}
          reloadKey={reload}
        />
      </div>
      <p className="hint">Démo en direct. Si l’aperçu reste vide, ouvre le site dans un nouvel onglet.</p>
    </>
  )
}

export default function ProjectModal({ project, onClose, onPrev, onNext }) {
  useEffect(() => {
    if (!project) return
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'ArrowLeft') onPrev()
      if (e.key === 'ArrowRight') onNext()
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose, onPrev, onNext])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            className="modal__panel"
            role="dialog"
            aria-modal="true"
            aria-label={project.title}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            style={{ '--accent': project.accent }}
          >
            <header className="modal__head">
              <div className="modal__title">
                <span className="modal__icon"><Icon name={project.icon} size={20} /></span>
                <div>
                  <h3>{project.title}</h3>
                  <p>{CATEGORY_LABEL[project.category]} · {project.status}</p>
                </div>
              </div>
              <div className="modal__nav">
                <button className="icon-btn" onClick={onPrev} aria-label="Projet précédent"><ChevronLeft size={18} /></button>
                <button className="icon-btn" onClick={onNext} aria-label="Projet suivant"><ChevronRight size={18} /></button>
                <button className="icon-btn" onClick={onClose} aria-label="Fermer"><X size={18} /></button>
              </div>
            </header>

            <div className="modal__body">
              <aside className="modal__info">
                <p className="modal__tagline">{project.tagline}</p>
                <p>{project.description}</p>
                <ul className="checks">
                  {project.highlights.map((h) => (
                    <li key={h}><Check size={15} /> {h}</li>
                  ))}
                </ul>
                <ul className="tags">
                  {project.stack.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
                {project.live && (
                  <a className="btn btn--light" href={project.live} target="_blank" rel="noreferrer">
                    Ouvrir le site <ArrowUpRight size={16} />
                  </a>
                )}
              </aside>

              <div className="modal__demo">
                {project.live ? (
                  <Demo key={project.id} project={project} />
                ) : (
                  <div className="modal__soon">
                    <Poster project={project} large />
                    <p className="hint">Ce projet est en cours de développement : la démo en ligne arrive bientôt.</p>
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
