import Reveal from './Reveal'
import Icon from './Icon'
import { services } from '../data/projects'

export default function Services() {
  return (
    <section id="services" className="section section--alt">
      <div className="container">
        <Reveal>
          <p className="eyebrow">Ce que je fais</p>
          <h2>Du premier croquis à la <span className="grad">mise en ligne</span></h2>
          <p className="lead">Un seul interlocuteur pour la conception, le développement et la visibilité de votre projet.</p>
        </Reveal>
        <div className="services">
          {services.map((s, i) => (
            <Reveal key={s.title} delay={i * 0.07} className="service">
              <span className="service__icon"><Icon name={s.icon} size={22} /></span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
