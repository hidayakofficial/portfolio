import { MotionConfig } from 'motion/react'
import { CursorProvider } from './components/Cursor'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Marquee } from './components/Marquee'
import { Services } from './components/Services'
import { CaseStudies } from './components/CaseStudies'
import { Highlights } from './components/Highlights'
import { Toolkit } from './components/Toolkit'
import { Numbers } from './components/Numbers'
import { Statement } from './components/Statement'
import { Bio } from './components/Bio'
import { Booking } from './components/Booking'
import { Footer } from './components/Footer'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CursorProvider>
        <Navbar />
        <main>
          <Hero />
          <Marquee />
          <Services />
          <CaseStudies />
          <Highlights />
          <Toolkit />
          <Numbers />
          <Statement />
          <Bio />
          <Booking />
        </main>
        <Footer />
      </CursorProvider>
    </MotionConfig>
  )
}
