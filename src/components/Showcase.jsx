import { useRef, useState } from 'react'
import { useInView } from 'framer-motion'
import { Check } from 'lucide-react'
import LiveFrame from './LiveFrame'
import FrameToolbar from './FrameToolbar'
import Icon from './Icon'
import { projects } from '../data/projects'

const items = projects.filter((p) => p.spotlight && p.live)

export default function Showcase() {
  const ref = useRef(null)
  const near = useInView(ref, { once: true, margin: '300px' }) // on ne charge la démo que près de l'écran
  const [id, setId] = useState(items[0].id)
  const [device, setDevice] = useState(items[0].device || 'desktop')
  const [reload, setReload] = useState(0)
  const p = items.find((i) => i.id === id)

  const pick = (item) => {
    setId(item.id)
    setDevice(item.device || 'desktop')
    setReload(0)
  }

  return (
    <div className="showcase" ref={ref} style={{ '--accent': p.accent }}>
      <div className="showcase__tabs" role="tablist" aria-label="Choisir une démo">
        {items.map((item) => (
          <button
            key={item.id}
            role="tab"
            aria-selected={item.id === id}
            className={item.id === id ? 'is-active' : ''}
            style={{ '--accent': item.accent }}
            onClick={() => pick(item)}
          >
            <span className="showcase__ico"><Icon name={item.icon} size={18} /></span>
            <span>
              <strong>{item.title}</strong>
              <small>{item.tagline}</small>
            </span>
          </button>
        ))}
      </div>

      <div className="showcase__stage">
        <div className="browser">
          <FrameToolbar url={p.live} device={device} onDevice={setDevice} onReload={() => setReload((n) => n + 1)} />
          {near ? (
            <LiveFrame url={p.live} title={`Démo ${p.title}`} device={device} height={520} reloadKey={reload} />
          ) : (
            <div style={{ height: 520 }} />
          )}
        </div>
        <ul className="showcase__points">
          {p.highlights.map((h) => (
            <li key={h}><Check size={15} /> {h}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}
