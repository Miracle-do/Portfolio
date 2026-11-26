import Reveal from './Reveal'
import { process } from '../data/projects'

export default function Process() {
  return (
    <section id="process" className="section section--alt">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Méthode</p>
          <h2>Une collaboration <span className="grad">simple et transparente</span></h2>
        </Reveal>
        <ol className="steps">
          {process.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.08} as="li" className="step">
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
