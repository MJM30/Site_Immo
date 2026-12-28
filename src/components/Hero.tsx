import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowDownRight, ArrowRight, ChevronLeft, ChevronRight, MapPin } from 'lucide-react'
import { PROPERTY_CONFIG } from '../config/property'

export function Hero() {
  const levels = PROPERTY_CONFIG.levels
  const [activeIndex, setActiveIndex] = useState(1) // Étage 02 par défaut (appartement témoin)
  const activeLevel = levels[activeIndex]

  const prevLevel = () => setActiveIndex((prev) => (prev - 1 + levels.length) % levels.length)
  const nextLevel = () => setActiveIndex((prev) => (prev + 1) % levels.length)

  return (
    <section
      id="projet"
      className="relative flex min-h-screen w-full flex-col justify-between overflow-hidden bg-[#0D131A] text-[#F7F5F0]"
      aria-label="Présentation principale du programme"
    >
      {/* Background Architectural Image */}
      <div className="absolute inset-0">
        <motion.img
          src={PROPERTY_CONFIG.hero.image}
          alt={PROPERTY_CONFIG.hero.imageAlt}
          initial={{ scale: 1.05, opacity: 0.88 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="h-full w-full object-cover object-center"
        />
        {/* Subtle editorial scrims for crisp readability without harsh gradients */}
        <div className="absolute inset-0 bg-[#0D131A]/38" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0D131A]/85 via-[#0D131A]/15 to-[#0D131A]/45" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0D131A]/75 via-[#0D131A]/20 to-transparent" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-6 pt-32 pb-12 lg:flex-row lg:items-end lg:justify-between lg:px-10 lg:pb-16">
        {/* Left: Brand Title, Location, Tagline, CTA */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <div className="mb-5 inline-flex items-center gap-2.5 border border-[#E2D9C9]/25 bg-[#0D131A]/45 px-3.5 py-1.5 backdrop-blur-sm">
            <MapPin className="h-3.5 w-3.5 text-[#B59469]" aria-hidden="true" />
            <span className="text-[11px] font-medium tracking-[0.2em] text-[#E2D9C9] uppercase">
              {PROPERTY_CONFIG.brand.fullLocation}
            </span>
          </div>

          <h1 className="font-serif text-5xl font-light tracking-[-0.01em] text-[#F7F5F0] sm:text-6xl lg:text-8xl lg:leading-[0.98]">
            {PROPERTY_CONFIG.brand.name}
          </h1>

          <p className="mt-2 text-xs tracking-[0.18em] text-[#B59469] uppercase">
            {PROPERTY_CONFIG.brand.temporaryNote}
          </p>

          <p className="mt-6 max-w-lg text-base font-light leading-relaxed text-[#EFEAE0]/90 sm:text-lg">
            {PROPERTY_CONFIG.brand.tagline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a
              href="#residence"
              className="group inline-flex items-center gap-3 bg-[#F7F5F0] px-7 py-3.5 text-[11px] font-semibold tracking-[0.2em] text-[#0D131A] uppercase transition-all duration-300 hover:bg-[#B59469] hover:text-[#0D131A]"
            >
              <span>{PROPERTY_CONFIG.hero.ctaPrimary}</span>
              <ArrowDownRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </a>
            <a
              href="#galerie"
              className="group inline-flex items-center gap-2.5 border border-white/30 bg-[#0D131A]/35 px-6 py-3.5 text-[11px] font-medium tracking-[0.2em] text-[#F7F5F0] uppercase backdrop-blur-sm transition-all duration-300 hover:border-[#B59469] hover:text-[#B59469]"
            >
              <span>{PROPERTY_CONFIG.hero.ctaSecondary}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
            </a>
          </div>
        </motion.div>

        {/* Right: Reference-inspired Architectural Level Selector Panel */}
        <motion.aside
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="mt-10 w-full max-w-sm border border-white/15 bg-[#0D131A]/72 p-6 backdrop-blur-md lg:mt-0 lg:p-7"
          aria-label="Sélecteur indicatif des niveaux"
        >
          {/* Header & Level Switcher */}
          <div className="flex items-center justify-between border-b border-white/12 pb-4">
            <span className="text-[10px] font-medium tracking-[0.22em] text-[#E2D9C9]/75 uppercase">
              La résidence · Niveau {activeLevel.code}
            </span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={prevLevel}
                className="flex h-7 w-7 items-center justify-center border border-white/20 text-[#F7F5F0] transition-colors hover:border-[#B59469] hover:text-[#B59469]"
                aria-label="Niveau précédent"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={nextLevel}
                className="flex h-7 w-7 items-center justify-center border border-white/20 text-[#F7F5F0] transition-colors hover:border-[#B59469] hover:text-[#B59469]"
                aria-label="Niveau suivant"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>

          {/* Animated Level Content */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeLevel.code}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="pt-5"
            >
              <div className="flex items-baseline justify-between gap-4">
                <span className="font-serif text-5xl font-light text-[#B59469]">
                  {activeLevel.code}
                </span>
                <span className="border border-[#B59469]/40 px-2.5 py-0.5 text-[10px] font-medium tracking-[0.14em] text-[#E2D9C9] uppercase">
                  {activeLevel.status}
                </span>
              </div>

              <h2 className="mt-3 font-serif text-2xl font-normal text-[#F7F5F0]">
                {activeLevel.name}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-[#E2D9C9]/75">
                {activeLevel.subtitle}
              </p>

              {/* Level Specs */}
              <div className="mt-5 grid grid-cols-2 gap-4 border-y border-white/12 py-4">
                <div>
                  <span className="block text-[10px] tracking-[0.16em] text-[#E2D9C9]/60 uppercase">
                    Surface est.
                  </span>
                  <span className="mt-1 block text-sm font-medium text-[#F7F5F0]">
                    {activeLevel.surface}
                  </span>
                </div>
                <div>
                  <span className="block text-[10px] tracking-[0.16em] text-[#E2D9C9]/60 uppercase">
                    Tarif indicatif
                  </span>
                  <span className="mt-1 block text-sm font-medium text-[#B59469]">
                    {activeLevel.price}
                  </span>
                </div>
              </div>

              <ul className="mt-4 space-y-1.5">
                {activeLevel.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2 text-xs text-[#EFEAE0]/80">
                    <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#B59469]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>

          {/* Direct level dots / chips */}
          <div className="mt-5 flex items-center gap-1.5" role="tablist" aria-label="Choisir un niveau">
            {levels.map((lvl, idx) => (
              <button
                key={lvl.code}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                onClick={() => setActiveIndex(idx)}
                className={`flex-1 py-1.5 text-[10px] font-medium tracking-[0.12em] transition-all ${
                  idx === activeIndex
                    ? 'bg-[#B59469] text-[#0D131A]'
                    : 'bg-white/8 text-[#E2D9C9]/70 hover:bg-white/15 hover:text-[#F7F5F0]'
                }`}
              >
                {lvl.code}
              </button>
            ))}
          </div>

          <a
            href="#galerie"
            className="mt-4 flex w-full items-center justify-between border border-white/25 px-4 py-3 text-[10px] font-medium tracking-[0.2em] text-[#F7F5F0] uppercase transition-colors hover:border-[#B59469] hover:bg-[#B59469] hover:text-[#0D131A]"
          >
            <span>Explorer les intérieurs</span>
            <ArrowRight className="h-3.5 w-3.5" />
          </a>
        </motion.aside>
      </div>

      {/* Subtle bottom bar */}
      <div className="relative z-10 border-t border-white/10 bg-[#0D131A]/45 backdrop-blur-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-3 text-[10px] tracking-[0.2em] text-[#E2D9C9]/70 uppercase lg:px-10">
          <span>{PROPERTY_CONFIG.brand.name} · 5 niveaux</span>
          <span className="hidden sm:inline">À partir de 99 000 $ · Estimations indicatives</span>
          <a href="#residence" className="transition-colors hover:text-[#B59469]">
            Défiler ↓
          </a>
        </div>
      </div>
    </section>
  )
}
