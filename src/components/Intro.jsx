import { lazy, Suspense, useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { GithubIcon, WhatsappIcon } from './Icons'
import Icon from './Icon'
import { useTypeOnce } from '../hooks/useTypewriter'
import { useLang } from '../i18n'

const Robot3D = lazy(() => import('./Robot3D'))
const KEY = 'portfolio-intro-seen'

// écran d'accueil : robot, nom, adresse qui s'écrit, réseaux — une fois par session
export default function Intro() {
  const { t } = useLang()
  const [show, setShow] = useState(() => {
    try {
      return sessionStorage.getItem(KEY) !== '1'
    } catch {
      return true
    }
  })
  const url = useTypeOnce(t('intro.url'), { delay: 1100, speed: 45, enabled: show })

  useEffect(() => {
    if (!show) return undefined
    document.body.style.overflow = 'hidden'
    const id = setTimeout(() => setShow(false), 3800)
    return () => {
      clearTimeout(id)
      document.body.style.overflow = ''
    }
  }, [show])

  useEffect(() => {
    if (show) return
    try {
      sessionStorage.setItem(KEY, '1')
    } catch {
      /* ignoré */
    }
    window.dispatchEvent(new Event('portfolio:intro-done'))
  }, [show])

  return (
    <AnimatePresence>
      {show && (
        <motion.div className="intro" initial={{ opacity: 1 }} exit={{ opacity: 0, filter: 'blur(8px)' }} transition={{ duration: 0.6 }} onClick={() => setShow(false)}>
          <div className="intro__inner">
            <motion.div className="intro__robot" initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.7 }}>
              <Suspense fallback={null}>
                <Robot3D waveOnLoad />
              </Suspense>
            </motion.div>
            <motion.h1 className="intro__name" initial={{ opacity: 0, y: 14, filter: 'blur(10px)' }} animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }} transition={{ delay: 0.5, duration: 0.7 }}>
              Miracle LOHOUNME
            </motion.h1>
            <p className="intro__url" aria-label={t('intro.url')}>
              {url}
              <i className="caret" />
            </p>
            <motion.div className="intro__social" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.6 }}>
              <GithubIcon />
              <WhatsappIcon />
              <Icon name="Mail" size={18} />
            </motion.div>
            <button type="button" className="intro__skip" onClick={() => setShow(false)}>{t('intro.skip')}</button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
