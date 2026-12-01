import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import Services from './components/Services'
import Projects from './components/Projects'
import About from './components/About'
import Process from './components/Process'
import Contact from './components/Contact'
import { useLang } from './i18n'

const YEAR = new Date().getFullYear()

export default function App() {
  const { t } = useLang()
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <Services />
        <Projects />
        <About />
        <Process />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer__inner">
          <span>{t('footer.rights', { year: YEAR })}</span>
          <a href="#top">{t('footer.top')}</a>
        </div>
      </footer>
    </>
  )
}
