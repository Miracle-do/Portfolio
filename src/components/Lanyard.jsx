import { useEffect, useRef } from 'react'
import { useLang } from '../i18n'

const SEGMENTS = 9
const GRAVITY = 2600 // px / s²
const DAMPING = 0.992
const ITER = 14
const ROT_DAMP = 0.018 // part de la vitesse relative retirée à chaque pas
const INTRO_KEY = 'portfolio-intro-seen'

/**
 * Badge suspendu à un cordon, simulé en physique (intégration de Verlet) :
 * - au chargement, la carte tombe du haut de l'écran, le cordon se tend et rebondit
 * - on peut attraper la carte (souris ou doigt), la lancer et la regarder osciller
 * Le DOM est mis à jour directement à chaque image, sans passer par l'état React.
 */
export default function Lanyard() {
  const { t } = useLang()
  const box = useRef(null)
  const card = useRef(null)
  const strapA = useRef(null)
  const strapB = useRef(null)
  const clipDot = useRef(null)

  useEffect(() => {
    const el = box.current
    const cardEl = card.current
    if (!el || !cardEl) return undefined
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    let W = el.clientWidth
    let cardW = 230
    let cardH = 326
    let segLen = 28
    let anchor = { x: 0, y: -24 }
    let pts = [] // corde : pts[0] = ancre, pts[SEGMENTS] = pince de la carte
    const bottom = { x: 0, y: 0, px: 0, py: 0 }
    let dragging = false
    const grab = { dx: 0, dy: 0 }
    const pointer = { x: 0, y: 0 }

    const layout = () => {
      W = el.clientWidth
      cardW = Math.max(150, Math.min(230, W * 0.56))
      cardH = cardW * 1.42
      segLen = Math.max(18, Math.min(30, el.clientHeight * 0.058))
      anchor = { x: W * 0.5, y: -26 }
      cardEl.style.width = `${cardW}px`
      cardEl.style.height = `${cardH}px`
      cardEl.style.fontSize = `${cardW / 20}px`
    }

    let restY = -26 // hauteur finale de l'ancre
    let dropD = 0 // distance parcourue par l'ancre pendant la chute
    let dropT = 1 // 0 → 1 pendant la chute
    const DROP_TIME = 1.15
    const easeOutBack = (x) => 1 + 2.4 * (x - 1) ** 3 + 1.4 * (x - 1) ** 2

    const init = (fall) => {
      layout()
      restY = anchor.y
      dropD = fall ? segLen * SEGMENTS + cardH + 90 : 0
      dropT = fall ? 0 : 1
      anchor.y = restY - dropD
      pts = []
      for (let i = 0; i <= SEGMENTS; i += 1) {
        const y = anchor.y + i * segLen
        pts.push({ x: anchor.x, y, px: anchor.x, py: y })
      }
      const last = pts[SEGMENTS]
      bottom.x = last.x
      bottom.y = last.y + cardH
      bottom.px = bottom.x - (fall ? 2.5 : 0) // petit élan latéral : la carte se met à osciller
      bottom.py = bottom.y
    }

    const verlet = (p, dt) => {
      const vx = (p.x - p.px) * DAMPING
      const vy = (p.y - p.py) * DAMPING
      p.px = p.x
      p.py = p.y
      p.x += vx
      p.y += vy + GRAVITY * dt * dt
    }

    const solve = () => {
      for (let k = 0; k < ITER; k += 1) {
        pts[0].x = anchor.x
        pts[0].y = anchor.y
        // corde : ne résiste qu'à l'étirement
        for (let i = 0; i < SEGMENTS; i += 1) {
          const a = pts[i]
          const b = pts[i + 1]
          const dx = b.x - a.x
          const dy = b.y - a.y
          const d = Math.hypot(dx, dy) || 0.0001
          if (d > segLen) {
            const diff = (d - segLen) / d
            if (i === 0) {
              b.x -= dx * diff
              b.y -= dy * diff
            } else {
              a.x += dx * diff * 0.5
              a.y += dy * diff * 0.5
              b.x -= dx * diff * 0.5
              b.y -= dy * diff * 0.5
            }
          }
        }
        // carte : barre rigide entre la pince et le bas de la carte
        const c = pts[SEGMENTS]
        const dx = bottom.x - c.x
        const dy = bottom.y - c.y
        const d = Math.hypot(dx, dy) || 0.0001
        const diff = (d - cardH) / d
        if (dragging) {
          c.x += dx * diff
          c.y += dy * diff
        } else {
          c.x += dx * diff * 0.5
          c.y += dy * diff * 0.5
          bottom.x -= dx * diff * 0.5
          bottom.y -= dy * diff * 0.5
        }
        if (dragging) {
          bottom.x = pointer.x + grab.dx
          bottom.y = pointer.y + grab.dy
        }
      }
      // amortit l'oscillation de la carte autour de sa pince (sinon elle fouette en retombant)
      if (!dragging) {
        const c = pts[SEGMENTS]
        const rvx = bottom.x - bottom.px - (c.x - c.px)
        const rvy = bottom.y - bottom.py - (c.y - c.py)
        bottom.px += rvx * ROT_DAMP
        bottom.py += rvy * ROT_DAMP
      }
    }

    const draw = () => {
      const c = pts[SEGMENTS]
      const dx = bottom.x - c.x
      const dy = bottom.y - c.y
      const angle = Math.atan2(-dx, dy) // rotation CSS (sens horaire)
      cardEl.style.transform = `translate(${c.x - cardW / 2}px, ${c.y - 6}px) rotate(${angle}rad)`
      cardEl.style.transformOrigin = `${cardW / 2}px 6px`
      let d = `M ${pts[0].x.toFixed(1)} ${pts[0].y.toFixed(1)}`
      for (let i = 1; i < pts.length - 1; i += 1) {
        const mx = (pts[i].x + pts[i + 1].x) / 2
        const my = (pts[i].y + pts[i + 1].y) / 2
        d += ` Q ${pts[i].x.toFixed(1)} ${pts[i].y.toFixed(1)} ${mx.toFixed(1)} ${my.toFixed(1)}`
      }
      d += ` L ${c.x.toFixed(1)} ${c.y.toFixed(1)}`
      strapA.current?.setAttribute('d', d)
      strapB.current?.setAttribute('d', d)
      clipDot.current?.setAttribute('cx', c.x.toFixed(1))
      clipDot.current?.setAttribute('cy', c.y.toFixed(1))
    }

    // ----- boucle -----
    let raf = 0
    let last = performance.now()
    let acc = 0
    let visible = true
    let running = false
    const STEP = 1 / 120
    const loop = (now) => {
      raf = requestAnimationFrame(loop)
      if (!visible || !running) {
        last = now
        return
      }
      acc += Math.min((now - last) / 1000, 0.05)
      last = now
      while (acc >= STEP) {
        if (dropT < 1) {
          dropT = Math.min(1, dropT + STEP / DROP_TIME)
          anchor.y = restY - dropD * (1 - easeOutBack(dropT))
        }
        pts.forEach((p, i) => i > 0 && verlet(p, STEP))
        if (dragging) {
          bottom.px = bottom.x // la vitesse du doigt devient l'élan du lancer
          bottom.py = bottom.y
        } else {
          verlet(bottom, STEP)
        }
        solve()
        acc -= STEP
      }
      draw()
    }

    init(!reduce)
    // la chute ne démarre qu'une fois l'écran d'intro fermé
    let seen = false
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === '1'
    } catch {
      /* ignoré */
    }
    const go = () => {
      running = true
      last = performance.now()
    }
    const onIntroDone = () => go()
    let fallbackTimer
    if (seen || reduce) {
      go()
    } else {
      window.addEventListener('portfolio:intro-done', onIntroDone, { once: true })
      fallbackTimer = setTimeout(go, 6000)
    }
    if (reduce) {
      for (let i = 0; i < 400; i += 1) {
        pts.forEach((p, k) => k > 0 && verlet(p, STEP))
        verlet(bottom, STEP)
        solve()
      }
      draw()
    } else {
      raf = requestAnimationFrame(loop)
    }

    // ----- interaction -----
    const local = (e) => {
      const r = el.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const onDown = (e) => {
      const p = local(e)
      pointer.x = p.x
      pointer.y = p.y
      grab.dx = bottom.x - p.x
      grab.dy = bottom.y - p.y
      dragging = true
      cardEl.setPointerCapture?.(e.pointerId)
      cardEl.classList.add('is-grabbed')
    }
    const onMove = (e) => {
      if (!dragging) return
      const p = local(e)
      pointer.x = p.x
      pointer.y = p.y
    }
    const onUp = () => {
      if (!dragging) return
      dragging = false
      cardEl.classList.remove('is-grabbed')
    }
    cardEl.addEventListener('pointerdown', onDown)
    cardEl.addEventListener('pointermove', onMove)
    cardEl.addEventListener('pointerup', onUp)
    cardEl.addEventListener('pointercancel', onUp)

    const ro = new ResizeObserver(() => {
      const oldW = W
      layout()
      anchor.y = restY - dropD * (1 - (dropT < 1 ? easeOutBack(dropT) : 1))
      if (Math.abs(oldW - W) > 1 && pts.length) {
        const shift = W * 0.5 - pts[0].x
        pts.forEach((p) => {
          p.x += shift
          p.px += shift
        })
        bottom.x += shift
        bottom.px += shift
        if (reduce) draw()
      }
    })
    ro.observe(el)

    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }, { threshold: 0 })
    io.observe(el)

    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(fallbackTimer)
      window.removeEventListener('portfolio:intro-done', onIntroDone)
      ro.disconnect()
      io.disconnect()
      cardEl.removeEventListener('pointerdown', onDown)
      cardEl.removeEventListener('pointermove', onMove)
      cardEl.removeEventListener('pointerup', onUp)
      cardEl.removeEventListener('pointercancel', onUp)
    }
  }, [])

  const word = 'MIRACLE · DIGITALE · '.repeat(8)

  return (
    <div className="lanyard" ref={box}>
      <svg className="lanyard__rope" aria-hidden="true">
        <defs>
          <path id="lanyard-path" ref={strapB} d="M0 0" />
        </defs>
        <path ref={strapA} d="M0 0" className="lanyard__strap" />
        <text className="lanyard__text">
          <textPath href="#lanyard-path" startOffset="4">{word}</textPath>
        </text>
        <circle ref={clipDot} r="7" className="lanyard__ring" cx="0" cy="0" />
      </svg>

      <div className="idcard" ref={card} role="img" aria-label={t('badge.alt')}>
        <span className="idcard__hole" aria-hidden="true" />
        <div className="idcard__brand" aria-hidden="true">
          <b>M</b>
          <span>MIRACLE<br />DIGITALE</span>
        </div>
        <div className="idcard__photo">
          <img src={`${import.meta.env.BASE_URL}miracle.jpg`} alt="" width="420" height="559" decoding="async" draggable="false" />
          <span className="idcard__glow" aria-hidden="true" />
          <svg className="idcard__star" viewBox="0 0 40 40" aria-hidden="true">
            <path d="M20 2l3 11 11-5-6 10 10 4-10 4 6 10-11-5-3 11-3-11-11 5 6-10-10-4 10-4-6-10 11 5z" fill="#c9a36a" />
          </svg>
        </div>
        <div className="idcard__word" aria-hidden="true">MIRACLE</div>
        <div className="idcard__label">
          <strong>MIRACLE L.</strong>
          <span>{t('badge.role')}</span>
        </div>
      </div>
      <p className="lanyard__hint">{t('badge.hint')}</p>
    </div>
  )
}
