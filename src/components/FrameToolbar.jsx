import { ExternalLink, Monitor, RotateCw, Smartphone, Tablet } from 'lucide-react'

const OPTIONS = [
  { id: 'desktop', label: 'Ordinateur', Icon: Monitor },
  { id: 'tablet', label: 'Tablette', Icon: Tablet },
  { id: 'mobile', label: 'Mobile', Icon: Smartphone },
]

export default function FrameToolbar({ url, device, onDevice, onReload }) {
  const host = url.replace(/^https?:\/\//, '').replace(/\/$/, '')
  return (
    <div className="toolbar">
      <div className="toolbar__dots" aria-hidden="true">
        <i /><i /><i />
      </div>
      <div className="toolbar__url" title={url}>
        <span className="toolbar__lock" aria-hidden="true" />
        {host}
      </div>
      <div className="toolbar__actions">
        <div className="seg" role="group" aria-label="Format d’affichage">
          {OPTIONS.map(({ id, label, Icon }) => (
            <button
              key={id}
              className={device === id ? 'is-active' : ''}
              onClick={() => onDevice(id)}
              aria-label={label}
              aria-pressed={device === id}
              title={label}
            >
              <Icon size={15} />
            </button>
          ))}
        </div>
        <button className="icon-btn" onClick={onReload} aria-label="Recharger l’aperçu" title="Recharger">
          <RotateCw size={15} />
        </button>
        <a className="icon-btn" href={url} target="_blank" rel="noreferrer" aria-label="Ouvrir dans un nouvel onglet" title="Ouvrir dans un nouvel onglet">
          <ExternalLink size={15} />
        </a>
      </div>
    </div>
  )
}
