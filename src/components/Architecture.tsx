import { motion } from 'framer-motion'
import { PROPERTY_CONFIG } from '../config/property'

export function Architecture() {
  return (
    <section id="architecture" className="bg-[#EFEAE0] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
          className="max-w-3xl"
        >
          <p className="text-[11px] font-medium tracking-[0.24em] text-[#96774E] uppercase">
            {PROPERTY_CONFIG.architecture.eyebrow}
          </p>
          <h2 className="mt-4 font-serif text-4xl font-light leading-[1.08] text-[#0D131A] sm:text-5xl">
            {PROPERTY_CONFIG.architecture.title}
          </h2>
          <p className="mt-5 text-[15px] leading-relaxed text-[#46423C]">
            {PROPERTY_CONFIG.architecture.lead}
          </p>
        </motion.div>

        {/* Dual Architectural Visuals */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-7"
          >
            <div className="overflow-hidden bg-[#141C24]">
              <img
                src={PROPERTY_CONFIG.architecture.facadeImage}
                alt={PROPERTY_CONFIG.architecture.facadeAlt}
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03] lg:aspect-auto lg:h-[440px]"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-3 text-xs tracking-wide text-[#6B655D]">
              {PROPERTY_CONFIG.architecture.facadeCaption}
            </figcaption>
          </motion.figure>

          <motion.figure
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.12 }}
            className="lg:col-span-5"
          >
            <div className="overflow-hidden bg-[#141C24]">
              <img
                src={PROPERTY_CONFIG.architecture.lobbyImage}
                alt={PROPERTY_CONFIG.architecture.lobbyAlt}
                className="aspect-[16/10] w-full object-cover transition-transform duration-700 hover:scale-[1.03] lg:aspect-auto lg:h-[440px]"
                loading="lazy"
              />
            </div>
            <figcaption className="mt-3 text-xs tracking-wide text-[#6B655D]">
              {PROPERTY_CONFIG.architecture.lobbyCaption}
            </figcaption>
          </motion.figure>
        </div>

        {/* 4 Prestations Pillars */}
        <div className="mt-16 grid gap-8 border-t border-[#141C24]/15 pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {PROPERTY_CONFIG.architecture.pillars.map((pillar, idx) => (
            <motion.article
              key={pillar.number}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
            >
              <span className="font-serif text-3xl font-light text-[#96774E]">
                {pillar.number}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-normal text-[#0D131A]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#46423C]">
                {pillar.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
