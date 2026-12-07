import { MotionConfig } from 'motion/react'
import { About } from './components/sections/About'
import { Contact } from './components/sections/Contact'
import { Exploring } from './components/sections/Exploring'
import { Footer } from './components/sections/Footer'
import { Hero } from './components/sections/Hero'
import { Journey } from './components/sections/Journey'
import { Nav } from './components/sections/Nav'
import { Projects } from './components/sections/Projects'
import { Skills } from './components/sections/Skills'
import { ScrollProgress } from './components/ui/ScrollProgress'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#about"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-sm focus:text-bg"
      >
        Skip to content
      </a>
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <About />
        <Projects />
        <Journey />
        <Skills />
        <Exploring />
        <Contact />
      </main>
      <Footer />
    </MotionConfig>
  )
}
