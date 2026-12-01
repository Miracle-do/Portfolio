import { useLang } from '../i18n'

const REPEAT = 8

function Row({ text, reverse }) {
  const items = Array.from({ length: REPEAT }, (_, i) => i)
  return (
    <div className={`marquee__row ${reverse ? 'is-reverse' : ''}`}>
      <div className="marquee__track">
        {[0, 1].map((half) => (
          <div className="marquee__group" key={half} aria-hidden={half === 1 ? 'true' : undefined}>
            {items.map((i) => (
              <span className="marquee__item" key={i}>{text}</span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  const { t } = useLang()
  const text = t('marquee')
  return (
    <div className="marquee" role="presentation">
      <span className="sr-only">{text}</span>
      <Row text={text} />
      <Row text={text} reverse />
    </div>
  )
}
