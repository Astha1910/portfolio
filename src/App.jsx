import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
import Achievements from './components/Achievements'
import Contact from './components/Contact'
import Footer from './components/Footer'
import useActiveSection from './hooks/useActiveSection'

const SECTION_IDS = ['home', 'about', 'skills', 'projects', 'achievements', 'contact']

export default function App() {
  const active = useActiveSection(SECTION_IDS)
  return (
    <>
      <Navbar active={active} />
      <main className="wrap">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
