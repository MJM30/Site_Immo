import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Presentation } from './components/Presentation'
import { InteriorGallery } from './components/InteriorGallery'
import { Architecture } from './components/Architecture'
import { ContactSection } from './components/ContactSection'
import { Footer } from './components/Footer'

export default function App() {
  const [selectedTypology, setSelectedTypology] = useState('T2 Contemporain (dès 99 000 $)')

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F7F5F0] text-[#141C24]">
        <a
          href="#residence"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:bg-[#B59469] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#0D131A]"
        >
          Aller au contenu principal
        </a>
        <Navbar />
        <main>
          <Hero />
          <Presentation onSelectTypology={setSelectedTypology} />
          <InteriorGallery />
          <Architecture />
          <ContactSection
            selectedTypology={selectedTypology}
            onTypologyChange={setSelectedTypology}
          />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  )
}
