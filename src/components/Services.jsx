import Reveal from './Reveal'
import Icon from './Icon'
import { useLang } from '../i18n'

export default function Services() {
  const { t } = useLang()
  return (
    <section id="services" className="section">
      <div className="container">
        <Reveal className="sectiontitle">
          <h2><span className="t1">{t('services.title')}</span> <span className="t2">{t('services.titleGrad')}</span></h2>
          <p className="sectiontitle__sub">{t('services.lead')}</p>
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
