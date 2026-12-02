import Intro from './components/Intro'
import Cursor from './components/Cursor'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Services from './components/Services'
import Process from './components/Process'
import Contact from './components/Contact'
import { useLang } from './i18n'

const YEAR = new Date().getFullYear()

export default function App() {
  const { t } = useLang()
  return (
    <>
      <div className="bg" aria-hidden="true" />
      <Intro />
      <Cursor />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Services />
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
