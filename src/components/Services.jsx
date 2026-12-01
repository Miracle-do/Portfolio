import Reveal from './Reveal'
import Icon from './Icon'
import { useLang } from '../i18n'

export default function Services() {
  const { t } = useLang()
  return (
    <section id="services" className="section section--alt">
      <div className="container">
        <Reveal>
          <p className="eyebrow">{t('services.eyebrow')}</p>
          <h2>{t('services.title')} <span className="grad">{t('services.titleGrad')}</span></h2>
          <p className="lead">{t('services.lead')}</p>
        </Reveal>
        <div className="services">
          {t('services.items').map((s, i) => (
            <Reveal key={s.icon} delay={i * 0.07} className="service">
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
