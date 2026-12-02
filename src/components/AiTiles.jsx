import { useEffect, useRef, useState } from 'react'
import claude from '../assets/ai/claude-color.svg'
import gemini from '../assets/ai/gemini-color.svg'
import openai from '../assets/ai/openai.svg'
import deepseek from '../assets/ai/deepseek-color.svg'
import perplexity from '../assets/ai/perplexity-color.svg'
import mistral from '../assets/ai/mistral-color.svg'
import huggingface from '../assets/ai/huggingface-color.svg'
import meta from '../assets/ai/meta-color.svg'
import copilot from '../assets/ai/copilot-color.svg'

// x / y en % de la section, s = taille (px), d = durée (s), a = décalage (s), dx/dy = amplitude (px), r = rotation (°)
// « sm » : tuile conservée sur téléphone. Les positions évitent le texte et le badge.
const TILES = [
  { img: claude, x: 4, y: 13, s: 60, d: 13, a: 0, dx: 10, dy: -16, r: 6, o: 0.55 },
  { img: gemini, x: 43, y: 9, s: 52, d: 16, a: -4, dx: -12, dy: 14, r: -7, o: 0.45 },
  { img: openai, x: 55, y: 64, s: 58, d: 14, a: -7, dx: 14, dy: -12, r: 5, o: 0.5, sm: true },
  { img: deepseek, x: 89, y: 18, s: 50, d: 12, a: -2, dx: -8, dy: 16, r: -5, o: 0.5, sm: true },
  { img: perplexity, x: 3, y: 67, s: 50, d: 17, a: -9, dx: 12, dy: 12, r: 8, o: 0.42 },
  { img: mistral, x: 52, y: 35, s: 44, d: 15, a: -5, dx: -10, dy: -14, r: -6, o: 0.38 },
  { img: huggingface, x: 92, y: 63, s: 54, d: 15, a: -3, dx: -12, dy: -10, r: 6, o: 0.5, sm: true },
  { img: meta, x: 29, y: 75, s: 48, d: 18, a: -11, dx: 10, dy: -14, r: -8, o: 0.4 },
  { img: copilot, x: 63, y: 14, s: 44, d: 14, a: -6, dx: 8, dy: 12, r: 7, o: 0.36 },
]

/** Quelques tuiles de verre avec des logos d'IA qui flottent doucement en fond (transform seulement : très léger). */
export default function AiTiles() {
  const ref = useRef(null)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined
    const io = new IntersectionObserver(([e]) => setPaused(!e.isIntersecting), { threshold: 0 })
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <div ref={ref} className={`aitiles ${paused ? 'is-paused' : ''}`} aria-hidden="true">
      {TILES.map((t, i) => (
        <span
          key={i}
          className={`aitile ${t.sm ? '' : 'aitile--lg'}`}
          style={{
            '--x': `${t.x}%`, '--y': `${t.y}%`, '--s': `${t.s}px`, '--d': `${t.d}s`, '--a': `${t.a}s`,
            '--dx': `${t.dx}px`, '--dy': `${t.dy}px`, '--r': `${t.r}deg`, '--o': t.o,
          }}
        >
          <img src={t.img} alt="" width="32" height="32" loading="lazy" decoding="async" draggable="false" />
        </span>
      ))}
    </div>
  )
}
