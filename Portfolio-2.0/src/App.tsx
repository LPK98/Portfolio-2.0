import { MotionConfig } from 'framer-motion'
import { Footer } from './components/layout/Footer'
import { Navbar } from './components/layout/Navbar'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Experience } from './components/sections/Experience'
import { Hero } from './components/sections/Hero'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { ParticleField } from './components/ui/ParticleField'

function App() {
  return (
    // reducedMotion="user": transform animations are skipped for visitors who ask for less motion.
    <MotionConfig reducedMotion="user">
      <div aria-hidden="true" className="page-backdrop" />
      <ParticleField />

      <a
        href="#main"
        className="fixed left-4 top-4 z-[60] -translate-y-24 rounded-lg bg-violet px-4 py-2 font-semibold text-white transition-transform focus:translate-y-0"
      >
        Skip to content
      </a>

      <Navbar />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}

export default App
