import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import Projects from './components/Projects'
import About from './components/About'
import Process from './components/Process'
import Contact from './components/Contact'

const YEAR = new Date().getFullYear()

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Services />
        <Projects />
        <About />
        <Process />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer__inner">
          <span>© {YEAR} Miracle LOHOUNME · Cotonou, Bénin</span>
          <a href="#top">Retour en haut</a>
        </div>
      </footer>
    </>
  )
}
