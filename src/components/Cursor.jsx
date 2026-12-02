import { useEffect, useRef } from 'react'

/** Petit carré néon qui suit le curseur avec un léger retard (souris uniquement). */
export default function Cursor() {
  const ref = useRef(null)
  useEffect(() => {
    if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return undefined
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined
    const el = ref.current
    let x = -100
    let y = -100
    let tx = -100
    let ty = -100
    let raf = 0
    const move = (e) => {
      tx = e.clientX
      ty = e.clientY
      el.style.opacity = '1'
    }
    const hide = () => { el.style.opacity = '0' }
    const loop = () => {
      x += (tx - x) * 0.16
      y += (ty - y) * 0.16
      el.style.transform = `translate(${x - 9}px, ${y - 9}px)`
      raf = requestAnimationFrame(loop)
    }
    window.addEventListener('pointermove', move, { passive: true })
    document.addEventListener('pointerleave', hide)
    loop()
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', move)
      document.removeEventListener('pointerleave', hide)
    }
  }, [])
  return <span ref={ref} className="cursor" aria-hidden="true" />
}
