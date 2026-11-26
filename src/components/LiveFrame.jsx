import { useEffect, useRef, useState } from 'react'

const DEVICES = {
  desktop: { w: 1280 },
  tablet: { w: 820, shown: 520 },
  mobile: { w: 390, shown: 290 },
}

/**
 * Affiche un site réel dans un iframe réduit à l'échelle.
 * - le site est rendu à sa largeur « virtuelle » (1280 / 820 / 390 px) puis réduit pour tenir dans le cadre
 * - interactive=false : aperçu non cliquable (survol des cartes)
 */
export default function LiveFrame({
  url,
  title,
  device = 'desktop',
  height = 520,
  interactive = true,
  reloadKey = 0,
  className = '',
}) {
  const box = useRef(null)
  const [cw, setCw] = useState(0)
  const [loadedKey, setLoadedKey] = useState('')

  useEffect(() => {
    const el = box.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setCw(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const frameKey = `${url}-${reloadKey}`
  const loaded = loadedKey === frameKey
  const { w, shown } = DEVICES[device] || DEVICES.desktop
  const pad = device === 'desktop' ? 0 : 14
  const displayW = device === 'desktop' ? cw : Math.min(cw - pad * 2, shown)
  const viewH = height - pad * 2
  const scale = displayW > 0 ? displayW / w : 1

  return (
    <div
      ref={box}
      className={`stage stage--${device} ${interactive ? '' : 'stage--still'} ${className}`}
      style={{ height }}
    >
      {displayW > 0 && (
        <div className="viewport" style={{ width: displayW, height: viewH }}>
          <div className={`viewport__loader ${loaded ? 'is-hidden' : ''}`} aria-hidden="true">
            <span />
          </div>
          <iframe
            key={frameKey}
            src={url}
            title={title}
            loading="lazy"
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
            referrerPolicy="no-referrer"
            tabIndex={interactive ? 0 : -1}
            onLoad={() => setLoadedKey(frameKey)}
            style={{ width: w, height: viewH / scale, transform: `scale(${scale})` }}
          />
        </div>
      )}
    </div>
  )
}
