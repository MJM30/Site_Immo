import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PROPERTY_CONFIG } from '../config/property'

const STATUS_STYLE = {
  Disponible: 'border-[#233344]/25 bg-[#233344]/8 text-[#141C24]',
  'Dernières unités': 'border-[#B59469]/45 bg-[#B59469]/12 text-[#7A5E3B]',
  'Sur demande': 'border-[#141C24]/30 bg-[#141C24] text-[#F7F5F0]',
} as const

interface PresentationProps {
  onSelectTypology: (label: string) => void
}

export function Presentation({ onSelectTypology }: PresentationProps) {
  return (
    <section id="residence" className="relative bg-[#F7F5F0] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Intro editorial block */}
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-7"
          >
            <p className="text-[11px] font-medium tracking-[0.24em] text-[#B59469] uppercase">
              {PROPERTY_CONFIG.presentation.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.08] text-[#0D131A] sm:text-5xl lg:text-[3.5rem]">
              {PROPERTY_CONFIG.presentation.title}
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <p className="text-[15px] leading-relaxed text-[#46423C]">
              {PROPERTY_CONFIG.presentation.description}
            </p>
          </motion.div>
        </div>

        {/* Key metrics strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mt-16 grid grid-cols-1 border-y border-[#141C24]/15 sm:grid-cols-2 lg:grid-cols-5"
        >
          {PROPERTY_CONFIG.keyMetrics.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-8 pr-6 ${
                idx !== 0 ? 'border-t border-[#141C24]/10 sm:border-t-0 lg:border-l lg:pl-7' : ''
              } ${idx === 2 || idx === 3 ? 'sm:border-t sm:border-[#141C24]/10 lg:border-t-0' : ''} ${
                idx === 4 ? 'sm:col-span-2 sm:border-t sm:border-[#141C24]/10 lg:col-span-1 lg:border-t-0' : ''
              } ${idx % 2 === 1 ? 'sm:border-l sm:border-[#141C24]/10 sm:pl-6' : ''}`}
            >
              <p className="text-[10px] font-medium tracking-[0.2em] text-[#6B655D] uppercase">
                {metric.label}
              </p>
              <p className="mt-3 font-serif text-3xl font-normal text-[#0D131A]">
                {metric.value}
              </p>
              <p className="mt-2 text-xs leading-snug text-[#6B655D]">{metric.detail}</p>
            </div>
          ))}
        </motion.div>

        {/* Typologies editorial list */}
        <div className="mt-20">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-[11px] font-medium tracking-[0.22em] text-[#6B655D] uppercase">
                Typologies & estimations
              </p>
              <h3 className="mt-2 font-serif text-3xl font-light text-[#0D131A]">
                Collection d’appartements
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-[#6B655D]">
              {PROPERTY_CONFIG.presentation.disclaimer}
            </p>
          </div>

          <div className="mt-8 overflow-x-auto border-t border-[#141C24]/15">
            <table className="w-full min-w-[680px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#141C24]/12 text-[10px] font-medium tracking-[0.2em] text-[#6B655D] uppercase">
                  <th className="py-4 pr-4">Typologie</th>
                  <th className="py-4 px-4">Pièces</th>
                  <th className="py-4 px-4">Surface est.</th>
                  <th className="py-4 px-4">Niveaux</th>
                  <th className="py-4 px-4">Prix indicatif</th>
                  <th className="py-4 px-4">Statut</th>
                  <th className="py-4 pl-4 text-right">Action</th>
                </tr>
              </thead>
              <tbody>
                {PROPERTY_CONFIG.presentation.typologies.map((item) => (
                  <tr
                    key={item.id}
                    className="group border-b border-[#141C24]/10 transition-colors hover:bg-[#EFEAE0]/70"
                  >
                    <td className="py-5 pr-4">
                      <span className="font-serif text-xl text-[#0D131A]">{item.label}</span>
                    </td>
                    <td className="py-5 px-4 text-sm text-[#46423C]">
                      {item.rooms}
                      <span className="block text-xs text-[#6B655D]">{item.bedrooms}</span>
                    </td>
                    <td className="py-5 px-4 text-sm font-medium text-[#141C24]">
                      {item.surface}
                    </td>
                    <td className="py-5 px-4 text-xs tracking-wide text-[#6B655D] uppercase">
                      {item.levels}
                    </td>
                    <td className="py-5 px-4 font-serif text-xl text-[#0D131A]">
                      {item.priceFrom}
                    </td>
                    <td className="py-5 px-4">
                      <span
                        className={`inline-block border px-2.5 py-1 text-[10px] font-medium tracking-[0.14em] uppercase ${
                          STATUS_STYLE[item.status]
                        }`}
                      >
                        {item.status}
                      </span>
                    </td>
                    <td className="py-5 pl-4 text-right">
                      <a
                        href="#contact"
                        onClick={() => {
                          const optionValue =
                            item.priceFrom === 'Sur demande'
                              ? `${item.label} (sur demande)`
                              : `${item.label} (dès ${item.priceFrom})`
                          onSelectTypology(optionValue)
                        }}
                        className="inline-flex items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] text-[#141C24] uppercase transition-colors group-hover:text-[#96774E]"
                      >
                        <span>Se renseigner</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  )
}
