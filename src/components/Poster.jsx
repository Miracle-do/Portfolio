import Icon from './Icon'

/** Visuel de repli d'un projet : dégradé à la couleur du projet + icône. Utilise `image` si fournie. */
export default function Poster({ project, large = false }) {
  const { accent, icon, title, image } = project
  return (
    <div
      className={`poster ${large ? 'poster--large' : ''}`}
      style={{
        '--accent': accent,
        backgroundImage: image
          ? `linear-gradient(180deg, transparent 40%, rgba(5,7,13,.85)), url(${import.meta.env.BASE_URL}${image})`
          : undefined,
      }}
    >
      {!image && (
        <>
          <span className="poster__grid" />
          <span className="poster__icon">
            <Icon name={icon} size={large ? 44 : 30} strokeWidth={1.5} />
          </span>
          <span className="poster__name">{title}</span>
        </>
      )}
    </div>
  )
}
