import { Download } from 'lucide-react'
import Reveal from './Reveal'
import Icon from './Icon'
import { journey, skills } from '../data/projects'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <div className="about">
          <Reveal>
            <p className="eyebrow">À propos</p>
            <h2>Un développeur qui <span className="grad">construit et entreprend</span></h2>
            <p className="lead">
              Basé à Cotonou, je me suis formé en autodidacte au développement full-stack, tout en étudiant l’administration des réseaux informatiques à l’ENEAM. J’ai fondé MIRACLE DIGITALE pour aider les commerçants et PME béninoises à gagner en visibilité, et DevFusion Squad pour faire grandir une communauté de développeurs juniors.
            </p>
            <p>
              Je ne sépare pas la technique du produit : une interface doit être claire, rapide et utile à la personne qui l’utilise.
            </p>
            <a className="btn btn--ghost" href={`${import.meta.env.BASE_URL}CV_LOHOUNME_Miracle_Melvyn.pdf`} download>
              <Download size={16} /> Télécharger mon CV
            </a>
          </Reveal>

          <Reveal delay={0.1}>
            <ol className="journey">
              {journey.map((j) => (
                <li key={j.title}>
                  <span className="journey__icon"><Icon name={j.icon} size={18} /></span>
                  <div>
                    <h3>{j.title}</h3>
                    <p>{j.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Reveal>
        </div>

        <Reveal className="subhead">
          <h3>Compétences techniques</h3>
        </Reveal>
        <div className="skills">
          {skills.map((g, i) => (
            <Reveal key={g.group} delay={i * 0.06} className="skill">
              <h4><Icon name={g.icon} size={17} /> {g.group}</h4>
              <ul className="tags">
                {g.items.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
