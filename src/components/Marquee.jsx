import { useLang } from '../i18n'

const REPEAT = 10

function Row({ a, b, reverse }) {
  return (
    <div className={`marquee__row ${reverse ? 'is-reverse' : ''}`}>
      <div className="marquee__track">
        {[0, 1].map((half) => (
          <div className="marquee__group" key={half} aria-hidden={half === 1 ? 'true' : undefined}>
            {Array.from({ length: REPEAT }, (_, i) => (
              <span className="marquee__item" key={i}>
                <span className="marquee__a">{a}</span> <span className="marquee__b">{b}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Marquee() {
  const { t } = useLang()
  const { a, b } = t('marquee')
  return (
    <div className="marquee" role="presentation">
      <span className="sr-only">{a} {b}</span>
      <Row a={a} b={b} />
      <Row a={a} b={b} reverse />
    </div>
  )
}
