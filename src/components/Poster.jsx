import { useState } from 'react'
import Icon from './Icon'

/**
 * Visuel d'un projet.
 * - base : dégradé à la couleur du projet + icône (toujours en dessous)
 * - withShot : superpose la capture du site (public/projects/<id>.jpg, générée par `npm run shots`)
 *   ou l'image fournie dans `project.image`. Si elle est absente, le visuel de base reste affiché.
 */
export default function Poster({ project, large = false, withShot = false }) {
  const { accent, icon, title, image, live, id, device } = project
  const [state, setState] = useState('idle') // idle | ok | error
  const src = withShot && (image || live) ? `${import.meta.env.BASE_URL}${image || `projects/${id}.jpg`}` : null
  const phone = device === 'mobile'

  return (
    <div className={`poster ${large ? 'poster--large' : ''} ${state === 'ok' ? 'has-shot' : ''}`} style={{ '--accent': accent }}>
      <span className="poster__grid" />
      <span className="poster__icon">
        <Icon name={icon} size={large ? 44 : 30} strokeWidth={1.5} />
      </span>
      <span className="poster__name">{title}</span>
      {src && state !== 'error' && (
        <img
          className={`poster__shot ${phone ? 'poster__shot--phone' : ''} ${state === 'ok' ? 'is-loaded' : ''}`}
          src={src}
          alt=""
          loading="lazy"
          decoding="async"
          onLoad={() => setState('ok')}
          onError={() => setState('error')}
        />
      )}
    </div>
  )
}
