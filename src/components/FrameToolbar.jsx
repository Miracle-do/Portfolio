import { ExternalLink, Monitor, RotateCw, Smartphone, Tablet } from 'lucide-react'
import { useLang } from '../i18n'

const OPTIONS = [
  { id: 'desktop', Icon: Monitor },
  { id: 'tablet', Icon: Tablet },
  { id: 'mobile', Icon: Smartphone },
]

export default function FrameToolbar({ url, device, onDevice, onReload }) {
  const { t } = useLang()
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
        <div className="seg" role="group" aria-label={t('toolbar.format')}>
          {OPTIONS.map(({ id, Icon }) => {
            const label = t(`toolbar.${id}`)
            return (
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
            )
          })}
        </div>
        <button className="icon-btn" onClick={onReload} aria-label={t('toolbar.reload')} title={t('toolbar.reload')}>
          <RotateCw size={15} />
        </button>
        <a className="icon-btn" href={url} target="_blank" rel="noreferrer" aria-label={t('toolbar.newTab')} title={t('toolbar.newTab')}>
          <ExternalLink size={15} />
        </a>
      </div>
    </div>
  )
}
