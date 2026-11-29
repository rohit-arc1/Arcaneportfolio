import { MotionConfig } from 'motion/react'
import { useEffect } from 'react'
import { About } from './components/About'
import { Contact } from './components/Contact'
import { Cursor } from './components/Cursor'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Nav } from './components/Nav'
import { Playground } from './components/Playground'
import { Services } from './components/Services'
import { Testimonials } from './components/Testimonials'
import { Toolkit } from './components/Toolkit'
import { Work } from './components/Work'
import { site } from './data/site'

export default function App() {
  useEffect(() => {
    document.title = `${site.brand} — ${site.role} | High-retention edits for creators`
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <a href="#main" className="sr-only z-[60] border-2 border-ink bg-volt px-3 py-2 focus:not-sr-only focus:fixed focus:left-3 focus:top-3">
        Skip to content
      </a>
      <Cursor />
      <Nav />
      <main id="main">
        <Hero />
        <div className="relative z-10 -my-3">
          <Marquee words={['Cut', 'Hook', 'Retain', 'Repeat']} className="rotate-[-1.5deg] bg-volt" />
          <Marquee words={['Gaming', 'Docs', 'Shorts', 'IRL', 'Motion']} className="-mt-1 rotate-[1deg] bg-ink text-paper" reverse />
        </div>
        <About />
        <Work />
        <Services />
        <Playground />
        <Toolkit />
        <Testimonials />
      </main>
      <Contact />
    </MotionConfig>
  )
}
