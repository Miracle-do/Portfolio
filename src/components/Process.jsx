import Reveal from './Reveal'
import { useLang } from '../i18n'

export default function Process() {
  const { t } = useLang()
  return (
    <section id="process" className="section">
      <div className="container">
        <Reveal className="sectiontitle">
          <h2><span className="t1">{t('process.title')}</span> <span className="t2">{t('process.titleGrad')}</span></h2>
        </Reveal>
        <ol className="steps">
          {t('process.steps').map((s, i) => (
            <Reveal key={i} delay={i * 0.08} as="li" className="step">
              <span className="step__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
