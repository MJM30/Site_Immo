import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { PROPERTY_CONFIG } from '../config/property'

const NAV_LINKS = [
  { label: 'Le projet', href: '#projet' },
  { label: 'La résidence', href: '#residence' },
  { label: 'Galerie', href: '#galerie' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleLinkClick = () => {
    setMobileOpen(false)
  }

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0D131A]/92 backdrop-blur-md border-b border-white/10 py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.18)]'
            : 'bg-gradient-to-b from-[#0D131A]/70 via-[#0D131A]/30 to-transparent py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
          {/* Logo */}
          <a
            href="#projet"
            className="group flex items-center gap-3 text-[#F7F5F0] focus-visible:outline-2 focus-visible:outline-[#B59469]"
            aria-label={`${PROPERTY_CONFIG.brand.name} — Retour en haut`}
          >
            <span className="flex h-8 w-8 items-center justify-center border border-[#B59469]/70 text-[11px] font-medium tracking-[0.14em] text-[#B59469] transition-colors group-hover:bg-[#B59469] group-hover:text-[#0D131A]">
              PX
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-serif text-xl font-normal tracking-[0.08em] uppercase">
                {PROPERTY_CONFIG.brand.name}
              </span>
              <span className="mt-0.5 text-[9px] font-medium tracking-[0.22em] text-[#E2D9C9]/75 uppercase">
                {PROPERTY_CONFIG.brand.city}
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav aria-label="Navigation principale" className="hidden items-center gap-9 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="relative py-1 text-[12px] font-medium tracking-[0.18em] text-[#F7F5F0]/85 uppercase transition-colors hover:text-[#F7F5F0] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#B59469] after:transition-all after:duration-300 hover:after:w-full"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#contact"
              className="border border-[#B59469]/80 bg-[#B59469]/10 px-5 py-2.5 text-[11px] font-medium tracking-[0.18em] text-[#F7F5F0] uppercase transition-all duration-300 hover:border-[#B59469] hover:bg-[#B59469] hover:text-[#0D131A]"
            >
              Nous contacter
            </a>
          </nav>

          {/* Mobile toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center border border-white/25 text-[#F7F5F0] transition-colors hover:border-[#B59469] hover:text-[#B59469] md:hidden"
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Menu mobile"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-[#0D131A]/98 px-8 pt-28 pb-10 backdrop-blur-xl md:hidden"
          >
            <nav aria-label="Navigation mobile" className="flex flex-col gap-6">
              {NAV_LINKS.map((link, idx) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  onClick={handleLinkClick}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * idx, duration: 0.3 }}
                  className="border-b border-white/10 pb-4 font-serif text-3xl font-light tracking-wide text-[#F7F5F0] transition-colors hover:text-[#B59469]"
                >
                  {link.label}
                </motion.a>
              ))}
              <motion.a
                href="#architecture"
                onClick={handleLinkClick}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15, duration: 0.3 }}
                className="border-b border-white/10 pb-4 font-serif text-3xl font-light tracking-wide text-[#F7F5F0] transition-colors hover:text-[#B59469]"
              >
                Architecture
              </motion.a>
              <motion.a
                href="#contact"
                onClick={handleLinkClick}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.3 }}
                className="mt-4 inline-flex w-full items-center justify-center bg-[#B59469] px-6 py-4 text-xs font-medium tracking-[0.2em] text-[#0D131A] uppercase transition-colors hover:bg-[#c8a87d]"
              >
                Nous contacter
              </motion.a>
            </nav>

            <div className="space-y-2 border-t border-white/10 pt-6 text-xs tracking-wider text-[#E2D9C9]/70">
              <p className="uppercase text-[#B59469]">{PROPERTY_CONFIG.brand.fullLocation}</p>
              <div className="flex flex-col gap-1 pt-1">
                {PROPERTY_CONFIG.contact.phones.map((phone) => (
                  <a
                    key={phone.href}
                    href={phone.href}
                    className="text-sm text-[#F7F5F0] hover:text-[#B59469]"
                  >
                    {phone.display}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
