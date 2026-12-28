import { useState, useCallback, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react'
import { PROPERTY_CONFIG } from '../config/property'

export function InteriorGallery() {
  const rooms = PROPERTY_CONFIG.gallery.rooms
  const [activeIndex, setActiveIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [lightboxOpen, setLightboxOpen] = useState(false)

  const currentRoom = rooms[activeIndex]
  const progressPercent = ((activeIndex + 1) / rooms.length) * 100

  const goTo = useCallback(
    (index: number) => {
      const normalized = (index + rooms.length) % rooms.length
      if (normalized === activeIndex) return
      setDirection(normalized > activeIndex ? 1 : -1)
      setActiveIndex(normalized)
    },
    [activeIndex, rooms.length],
  )

  const handlePrev = useCallback(() => {
    setDirection(-1)
    setActiveIndex((prev) => (prev - 1 + rooms.length) % rooms.length)
  }, [rooms.length])

  const handleNext = useCallback(() => {
    setDirection(1)
    setActiveIndex((prev) => (prev + 1) % rooms.length)
  }, [rooms.length])

  // Keyboard support inside lightbox
  useEffect(() => {
    if (!lightboxOpen) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxOpen(false)
      if (e.key === 'ArrowRight') handleNext()
      if (e.key === 'ArrowLeft') handlePrev()
    }
    window.addEventListener('keydown', onKeyDown)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.body.style.overflow = ''
    }
  }, [lightboxOpen, handleNext, handlePrev])

  const handleGalleryKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault()
      handleNext()
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault()
      handlePrev()
    }
  }

  return (
    <section
      id="galerie"
      className="relative bg-[#141C24] py-24 text-[#F7F5F0] lg:py-32"
      onKeyDown={handleGalleryKeyDown}
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-[11px] font-medium tracking-[0.24em] text-[#B59469] uppercase">
              {PROPERTY_CONFIG.gallery.eyebrow}
            </p>
            <h2 className="mt-3 font-serif text-4xl font-light text-[#F7F5F0] sm:text-5xl">
              {PROPERTY_CONFIG.gallery.title}
            </h2>
          </div>
          <p className="max-w-md text-sm font-light leading-relaxed text-[#E2D9C9]/75">
            {PROPERTY_CONFIG.gallery.subtitle}
          </p>
        </div>

        {/* Interactive Stage — Inspired by the reference video's editorial overlay */}
        <div
          className="mt-12 focus-visible:outline-2 focus-visible:outline-[#B59469]"
          tabIndex={0}
          role="region"
          aria-roledescription="carrousel"
          aria-label="Galerie interactive des pièces intérieures"
        >
          {/* Main Large Architectural Viewport */}
          <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#0D131A] sm:aspect-[16/9]">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.img
                key={currentRoom.id}
                src={currentRoom.image}
                alt={currentRoom.alt}
                custom={direction}
                initial={{ opacity: 0, scale: 1.035 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.99 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="h-full w-full object-cover object-center"
              />
            </AnimatePresence>

            {/* Subtle editorial edge gradients (never overpowering the architecture) */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#0D131A]/55 via-transparent to-[#0D131A]/55" />

            {/* Top-left Room Title Overlay (signature motif from reference video) */}
            <div className="pointer-events-none absolute top-5 left-5 sm:top-8 sm:left-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`label-${currentRoom.id}`}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.3 }}
                >
                  <p className="text-[10px] font-medium tracking-[0.22em] text-[#EFEAE0]/85 uppercase drop-shadow">
                    {currentRoom.eyebrow}
                  </p>
                  <p className="mt-1 font-serif text-4xl font-light text-[#F7F5F0] drop-shadow sm:text-5xl lg:text-6xl">
                    {currentRoom.name}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Top-right Counter & Expand Button */}
            <div className="absolute top-5 right-5 flex items-center gap-2 sm:top-8 sm:right-8">
              <span className="border border-white/25 bg-[#0D131A]/55 px-3 py-1.5 text-[11px] font-medium tracking-[0.18em] text-[#F7F5F0] backdrop-blur-md">
                {currentRoom.code} / 0{rooms.length}
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="flex h-9 w-9 items-center justify-center border border-white/25 bg-[#0D131A]/55 text-[#F7F5F0] backdrop-blur-md transition-colors hover:border-[#B59469] hover:bg-[#B59469] hover:text-[#0D131A]"
                aria-label={`Agrandir la vue ${currentRoom.name}`}
              >
                <Maximize2 className="h-4 w-4" />
              </button>
            </div>

            {/* Bottom Controls Overlay: Prev/Next + Surface tag */}
            <div className="absolute inset-x-5 bottom-5 flex items-end justify-between sm:inset-x-8 sm:bottom-7">
              <div className="hidden items-center gap-3 sm:flex">
                <span className="border border-white/20 bg-[#0D131A]/55 px-3.5 py-1.5 text-[11px] tracking-[0.14em] text-[#EFEAE0] backdrop-blur-md">
                  {currentRoom.surfaceEstimate}
                </span>
              </div>

              <div className="ml-auto flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="flex h-11 w-11 items-center justify-center border border-white/25 bg-[#0D131A]/65 text-[#F7F5F0] backdrop-blur-md transition-all hover:border-[#B59469] hover:bg-[#B59469] hover:text-[#0D131A]"
                  aria-label="Pièce précédente"
                >
                  <ChevronLeft className="h-5 w-5" />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="flex h-11 w-11 items-center justify-center border border-white/25 bg-[#0D131A]/65 text-[#F7F5F0] backdrop-blur-md transition-all hover:border-[#B59469] hover:bg-[#B59469] hover:text-[#0D131A]"
                  aria-label="Pièce suivante"
                >
                  <ChevronRight className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Progress Bar */}
          <div className="mt-0.5 h-[2px] w-full bg-white/10" aria-hidden="true">
            <motion.div
              className="h-full bg-[#B59469]"
              initial={false}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            />
          </div>

          {/* Room Description & Materials Strip */}
          <div className="grid gap-8 border-b border-white/12 py-8 lg:grid-cols-12 lg:items-center">
            <AnimatePresence mode="wait">
              <motion.div
                key={`desc-${currentRoom.id}`}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3 }}
                className="lg:col-span-7"
              >
                <div className="flex flex-wrap items-baseline gap-4">
                  <h3 className="font-serif text-3xl font-light text-[#F7F5F0]">
                    {currentRoom.name}
                  </h3>
                  <span className="text-xs tracking-[0.14em] text-[#B59469] uppercase sm:hidden">
                    {currentRoom.surfaceEstimate}
                  </span>
                </div>
                <p className="mt-3 max-w-2xl text-sm font-light leading-relaxed text-[#E2D9C9]/80">
                  {currentRoom.description}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="lg:col-span-5">
              <p className="text-[10px] font-medium tracking-[0.2em] text-[#E2D9C9]/55 uppercase">
                Palette & matières
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {currentRoom.materials.map((mat) => (
                  <span
                    key={mat}
                    className="border border-white/15 bg-white/5 px-3 py-1.5 text-xs text-[#EFEAE0]/90"
                  >
                    {mat}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Clickable Thumbnails Selector */}
          <div
            className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4"
            role="tablist"
            aria-label="Sélectionner une pièce"
          >
            {rooms.map((room, idx) => {
              const isActive = idx === activeIndex
              return (
                <button
                  key={room.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => goTo(idx)}
                  className={`group text-left transition-all focus-visible:outline-2 focus-visible:outline-[#B59469] ${
                    isActive ? 'opacity-100' : 'opacity-60 hover:opacity-95'
                  }`}
                >
                  <div
                    className={`relative aspect-[16/10] overflow-hidden border transition-all duration-300 ${
                      isActive ? 'border-[#B59469]' : 'border-white/12 group-hover:border-white/35'
                    }`}
                  >
                    <img
                      src={room.image}
                      alt={`Miniature ${room.name}`}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      loading="lazy"
                    />
                    {isActive && (
                      <div className="absolute inset-x-0 bottom-0 h-[3px] bg-[#B59469]" />
                    )}
                  </div>
                  <div className="mt-2.5 flex items-baseline justify-between gap-2">
                    <span className="font-serif text-lg font-normal text-[#F7F5F0]">
                      {room.name}
                    </span>
                    <span
                      className={`text-[10px] tracking-[0.18em] ${
                        isActive ? 'text-[#B59469]' : 'text-[#E2D9C9]/55'
                      }`}
                    >
                      {room.code}
                    </span>
                  </div>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* Fullscreen Lightbox Modal */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={`Vue agrandie — ${currentRoom.name}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex flex-col justify-between bg-[#0D131A]/96 p-5 backdrop-blur-xl sm:p-8"
            onClick={() => setLightboxOpen(false)}
          >
            <div
              className="flex items-center justify-between text-[#F7F5F0]"
              onClick={(e) => e.stopPropagation()}
            >
              <div>
                <p className="text-[10px] tracking-[0.22em] text-[#B59469] uppercase">
                  {currentRoom.eyebrow}
                </p>
                <p className="font-serif text-2xl sm:text-3xl">{currentRoom.name}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="flex h-10 w-10 items-center justify-center border border-white/25 text-[#F7F5F0] transition-colors hover:border-[#B59469] hover:text-[#B59469]"
                aria-label="Fermer la vue agrandie"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div
              className="relative mx-auto my-4 flex max-h-[75vh] w-full max-w-6xl flex-1 items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              <AnimatePresence mode="wait">
                <motion.img
                  key={`lb-${currentRoom.id}`}
                  src={currentRoom.image}
                  alt={currentRoom.alt}
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.3 }}
                  className="max-h-[75vh] w-auto object-contain"
                />
              </AnimatePresence>
              <button
                type="button"
                onClick={handlePrev}
                className="absolute left-0 flex h-11 w-11 items-center justify-center border border-white/25 bg-[#0D131A]/75 text-[#F7F5F0] transition-colors hover:border-[#B59469] hover:text-[#B59469] sm:-left-4"
                aria-label="Pièce précédente"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="absolute right-0 flex h-11 w-11 items-center justify-center border border-white/25 bg-[#0D131A]/75 text-[#F7F5F0] transition-colors hover:border-[#B59469] hover:text-[#B59469] sm:-right-4"
                aria-label="Pièce suivante"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>

            <div
              className="text-center text-xs tracking-[0.16em] text-[#E2D9C9]/70 uppercase"
              onClick={(e) => e.stopPropagation()}
            >
              {currentRoom.code} / 0{rooms.length} · Utilisez les flèches du clavier ou Échap pour fermer
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
