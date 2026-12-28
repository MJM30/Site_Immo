import { PROPERTY_CONFIG } from '../config/property'

export function Footer() {
  return (
    <footer className="bg-[#0D131A] text-[#E2D9C9]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10 lg:py-20">
        <div className="grid gap-12 border-b border-white/10 pb-12 md:grid-cols-12">
          {/* Brand block */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center border border-[#B59469]/70 text-xs font-medium tracking-[0.14em] text-[#B59469]">
                PX
              </span>
              <div>
                <p className="font-serif text-2xl font-light tracking-[0.06em] text-[#F7F5F0] uppercase">
                  {PROPERTY_CONFIG.brand.name}
                </p>
                <p className="text-[10px] tracking-[0.2em] text-[#B59469] uppercase">
                  {PROPERTY_CONFIG.brand.fullLocation}
                </p>
              </div>
            </div>
            <p className="mt-5 max-w-sm text-sm font-light leading-relaxed text-[#E2D9C9]/70">
              {PROPERTY_CONFIG.brand.tagline}
            </p>
            <p className="mt-3 text-xs text-[#E2D9C9]/50">{PROPERTY_CONFIG.brand.temporaryNote}</p>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3">
            <p className="text-[10px] font-medium tracking-[0.22em] text-[#B59469] uppercase">
              Navigation
            </p>
            <ul className="mt-4 space-y-2.5 text-sm">
              {PROPERTY_CONFIG.footer.links.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-[#E2D9C9]/75 transition-colors hover:text-[#F7F5F0]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct contact */}
          <div className="md:col-span-4">
            <p className="text-[10px] font-medium tracking-[0.22em] text-[#B59469] uppercase">
              Coordonnées
            </p>
            <div className="mt-4 space-y-2.5 text-sm">
              {PROPERTY_CONFIG.contact.phones.map((phone) => (
                <div key={phone.href}>
                  <a
                    href={phone.href}
                    className="text-[#F7F5F0] transition-colors hover:text-[#B59469]"
                  >
                    {phone.display}
                  </a>
                  <span className="ml-2 text-xs text-[#E2D9C9]/60">— {phone.label}</span>
                </div>
              ))}
              <p className="pt-2 text-xs text-[#E2D9C9]/65">
                {PROPERTY_CONFIG.contact.emailPlaceholder}
              </p>
              <p className="text-xs text-[#E2D9C9]/65">{PROPERTY_CONFIG.contact.address}</p>
            </div>
          </div>
        </div>

        {/* Bottom legal notice */}
        <div className="flex flex-col justify-between gap-4 pt-8 text-xs text-[#E2D9C9]/55 lg:flex-row lg:items-center">
          <p className="max-w-3xl leading-relaxed">{PROPERTY_CONFIG.footer.legalNote}</p>
          <p className="shrink-0">
            © {PROPERTY_CONFIG.brand.year} {PROPERTY_CONFIG.brand.name} — Maquette de démonstration
          </p>
        </div>
      </div>
    </footer>
  )
}
