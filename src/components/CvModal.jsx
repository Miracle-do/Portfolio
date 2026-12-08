import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { Download, ExternalLink, X, ZoomIn, ZoomOut } from 'lucide-react'
import { useLang } from '../i18n'

const PDF = `${import.meta.env.BASE_URL}CV_LOHOUNME_Miracle_Melvyn.pdf`
const PREVIEW = `${import.meta.env.BASE_URL}cv-preview.jpg`

/**
 * Consultation du CV sur le site : aperçu image (affichage fiable sur tous les téléphones et navigateurs),
 * avec téléchargement et ouverture du PDF d'origine.
 */
export default function CvModal({ open, onClose }) {
  const { t } = useLang()
  const [zoom, setZoom] = useState(false)
  const closeRef = useRef(null)

  useEffect(() => {
    if (!open) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    closeRef.current?.focus()
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return createPortal(
    <AnimatePresence onExitComplete={() => setZoom(false)}>
      {open && (
        <motion.div
          className="modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
        >
          <motion.div
            className="modal__panel cvmodal"
            role="dialog"
            aria-modal="true"
            aria-label={t('about.cvTitle')}
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
          >
            <header className="modal__head">
              <div className="modal__title">
                <div>
                  <h3>{t('about.cvTitle')}</h3>
                  <p>LOHOUNME Miracle Melvyn</p>
                </div>
              </div>
              <div className="modal__nav">
                <button className="icon-btn cvmodal__zoom" onClick={() => setZoom(!zoom)} aria-label={zoom ? t('about.cvZoomOut') : t('about.cvZoomIn')} title={zoom ? t('about.cvZoomOut') : t('about.cvZoomIn')}>
                  {zoom ? <ZoomOut size={18} /> : <ZoomIn size={18} />}
                </button>
                <a className="icon-btn" href={PDF} target="_blank" rel="noreferrer" aria-label={t('about.cvOpen')} title={t('about.cvOpen')}>
                  <ExternalLink size={18} />
                </a>
                <a className="icon-btn" href={PDF} download aria-label={t('about.cvDownload')} title={t('about.cvDownload')}>
                  <Download size={18} />
                </a>
                <button ref={closeRef} className="icon-btn" onClick={onClose} aria-label={t('about.cvClose')}>
                  <X size={18} />
                </button>
              </div>
            </header>

            <div className="cvmodal__body">
              <img
                className={`cvmodal__img ${zoom ? 'is-zoom' : ''}`}
                src={PREVIEW}
                alt={t('about.cvAlt')}
                onClick={() => setZoom(!zoom)}
                decoding="async"
              />
            </div>

            <footer className="cvmodal__foot">
              <a className="btn-grad" href={PDF} download>
                <Download size={15} /> {t('about.cvDownload')}
              </a>
            </footer>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  )
}
