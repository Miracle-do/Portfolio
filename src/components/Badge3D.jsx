import { useRef } from 'react'
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion'
import { useLang } from '../i18n'

/**
 * Badge « lanyard » en 3D CSS : la carte pend à son cordon (balancement), suit le pointeur
 * (inclinaison en perspective) et reflète la lumière. Aucune dépendance en plus.
 */
export default function Badge3D() {
  const { t } = useLang()
  const reduce = useReducedMotion()
  const ref = useRef(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 140, damping: 14, mass: 0.6 })
  const sy = useSpring(my, { stiffness: 140, damping: 14, mass: 0.6 })
  const rotY = useTransform(sx, [-0.5, 0.5], [-26, 26])
  const rotX = useTransform(sy, [-0.5, 0.5], [20, -20])
  const shine = useTransform(sx, [-0.5, 0.5], ['0% 0%', '100% 100%'])

  const onMove = (e) => {
    if (reduce || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    mx.set(Math.max(-0.5, Math.min(0.5, (e.clientX - r.left) / r.width - 0.5)))
    my.set(Math.max(-0.5, Math.min(0.5, (e.clientY - r.top) / r.height - 0.5)))
  }
  const onLeave = () => {
    mx.set(0)
    my.set(0)
  }

  return (
    <div className="badge3d" ref={ref} onPointerMove={onMove} onPointerLeave={onLeave} onPointerCancel={onLeave}>
      <div className="badge3d__swing">
        <svg className="badge3d__strap" viewBox="0 0 220 120" aria-hidden="true">
          <defs>
            <linearGradient id="strap" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#00f0ff" />
              <stop offset="1" stopColor="#2563eb" />
            </linearGradient>
          </defs>
          <path d="M34 0 L106 104" stroke="url(#strap)" strokeWidth="13" strokeLinecap="round" fill="none" />
          <path d="M186 0 L114 104" stroke="url(#strap)" strokeWidth="13" strokeLinecap="round" fill="none" />
          <rect x="94" y="96" width="32" height="20" rx="6" fill="#0b1b3d" stroke="#00f0ff" strokeWidth="2" />
        </svg>

        <motion.div className="badge3d__card" style={{ rotateX: reduce ? 0 : rotX, rotateY: reduce ? 0 : rotY }}>
          <span className="badge3d__slot" aria-hidden="true" />
          <div className="badge3d__photo">
            <img src={`${import.meta.env.BASE_URL}miracle.jpg`} alt={t('badge.alt')} width="420" height="559" decoding="async" />
            <span className="badge3d__big" aria-hidden="true">MIRACLE</span>
          </div>
          <div className="badge3d__info">
            <strong>Miracle LOHOUNME</strong>
            <span>{t('badge.role')}</span>
            <small>{t('badge.place')}</small>
            <span className="badge3d__bars" aria-hidden="true" />
          </div>
          <motion.span className="badge3d__shine" aria-hidden="true" style={{ backgroundPosition: shine }} />
        </motion.div>
      </div>
    </div>
  )
}
