import { useState, type FormEvent } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle2, Clock, Info, Mail, MapPin, Phone, Send } from 'lucide-react'
import { PROPERTY_CONFIG } from '../config/property'

interface FormData {
  name: string
  email: string
  phone: string
  typology: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  phone?: string
  message?: string
}

interface ContactSectionProps {
  selectedTypology: string
  onTypologyChange: (value: string) => void
}

const TYPOLOGY_OPTIONS = [
  'T2 Contemporain (dès 99 000 $)',
  'T3 Familial (dès 148 000 $)',
  'T4 Standing (dès 210 000 $)',
  'Penthouse Horizon (sur demande)',
]

export function ContactSection({ selectedTypology, onTypologyChange }: ContactSectionProps) {
  const [form, setForm] = useState<Omit<FormData, 'typology'>>({
    name: '',
    email: '',
    phone: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [submitted, setSubmitted] = useState(false)
  const [submittedName, setSubmittedName] = useState('')

  const validate = (): FormErrors => {
    const next: FormErrors = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      next.name = 'Veuillez indiquer votre nom complet.'
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      next.email = 'Veuillez saisir une adresse courriel valide.'
    }
    const phoneDigits = form.phone.replace(/[^\d+]/g, '')
    if (!form.phone.trim() || phoneDigits.length < 7) {
      next.phone = 'Veuillez indiquer un numéro de téléphone joignable.'
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      next.message = 'Merci d’écrire un court message (au moins 10 caractères).'
    }
    return next
  }

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const validation = validate()
    setErrors(validation)
    if (Object.keys(validation).length > 0) return

    setSubmittedName(form.name.trim())
    setSubmitted(true)
  }

  const handleReset = () => {
    setForm({
      name: '',
      email: '',
      phone: '',
      message: '',
    })
    setErrors({})
    setSubmitted(false)
  }

  return (
    <section id="contact" className="bg-[#F7F5F0] py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <div className="grid gap-14 lg:grid-cols-12">
          {/* Left column: Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5"
          >
            <p className="text-[11px] font-medium tracking-[0.24em] text-[#96774E] uppercase">
              {PROPERTY_CONFIG.contact.eyebrow}
            </p>
            <h2 className="mt-4 font-serif text-4xl font-light leading-[1.08] text-[#0D131A] sm:text-5xl">
              {PROPERTY_CONFIG.contact.title}
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed text-[#46423C]">
              {PROPERTY_CONFIG.contact.subtitle}
            </p>

            {/* Coordinates */}
            <div className="mt-10 space-y-6 border-t border-[#141C24]/15 pt-8">
              <div className="flex items-start gap-4">
                <Phone className="mt-1 h-4 w-4 shrink-0 text-[#96774E]" aria-hidden="true" />
                <div className="space-y-2">
                  <p className="text-[10px] font-medium tracking-[0.2em] text-[#6B655D] uppercase">
                    Téléphones directs
                  </p>
                  {PROPERTY_CONFIG.contact.phones.map((phone) => (
                    <div key={phone.href}>
                      <a
                        href={phone.href}
                        className="font-serif text-2xl text-[#0D131A] transition-colors hover:text-[#96774E]"
                      >
                        {phone.display}
                      </a>
                      <span className="block text-xs text-[#6B655D]">{phone.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="mt-1 h-4 w-4 shrink-0 text-[#96774E]" aria-hidden="true" />
                <div>
                  <p className="text-[10px] font-medium tracking-[0.2em] text-[#6B655D] uppercase">
                    Courriel
                  </p>
                  <p className="mt-1 text-sm text-[#141C24]">
                    {PROPERTY_CONFIG.contact.emailPlaceholder}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#96774E]" aria-hidden="true" />
                <div>
                  <p className="text-[10px] font-medium tracking-[0.2em] text-[#6B655D] uppercase">
                    Localisation du programme
                  </p>
                  <p className="mt-1 text-sm text-[#141C24]">{PROPERTY_CONFIG.contact.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Clock className="mt-1 h-4 w-4 shrink-0 text-[#96774E]" aria-hidden="true" />
                <div>
                  <p className="text-[10px] font-medium tracking-[0.2em] text-[#6B655D] uppercase">
                    Disponibilité
                  </p>
                  <p className="mt-1 text-sm text-[#141C24]">{PROPERTY_CONFIG.contact.hours}</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right column: Validated Simulated Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="border border-[#141C24]/15 bg-[#EFEAE0]/55 p-7 sm:p-10 lg:col-span-7"
          >
            <AnimatePresence mode="wait">
              {submitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  className="flex min-h-[420px] flex-col items-start justify-center"
                  role="status"
                  aria-live="polite"
                >
                  <CheckCircle2 className="h-11 w-11 text-[#96774E]" aria-hidden="true" />
                  <h3 className="mt-5 font-serif text-3xl font-light text-[#0D131A] sm:text-4xl">
                    Demande enregistrée (simulation)
                  </h3>
                  <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#46423C]">
                    Merci <strong className="font-medium text-[#0D131A]">{submittedName}</strong>.
                    Votre message concernant le programme{' '}
                    <span className="font-medium">{PROPERTY_CONFIG.brand.name}</span> ({selectedTypology})
                    a bien été validé localement.
                  </p>
                  <p className="mt-3 max-w-lg border-l-2 border-[#B59469] pl-4 text-xs leading-relaxed text-[#46423C]">
                    {PROPERTY_CONFIG.contact.simulationNotice} Pour échanger immédiatement, vous
                    pouvez appeler le +243 811 495 422 ou le +33 759 000 744.
                  </p>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="mt-8 border border-[#141C24] px-6 py-3 text-[11px] font-medium tracking-[0.18em] text-[#141C24] uppercase transition-colors hover:bg-[#141C24] hover:text-[#F7F5F0]"
                  >
                    Envoyer un autre message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  noValidate
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-6"
                >
                  <div className="flex items-start gap-2.5 border-b border-[#141C24]/12 pb-5 text-xs leading-relaxed text-[#46423C]">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#96774E]" aria-hidden="true" />
                    <span>{PROPERTY_CONFIG.contact.simulationNotice}</span>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-[10px] font-medium tracking-[0.2em] text-[#141C24] uppercase"
                      >
                        Nom complet *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value })
                          if (errors.name) setErrors({ ...errors, name: undefined })
                        }}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'error-name' : undefined}
                        placeholder="Ex. : Jean Kabongo"
                        className={`mt-2 w-full border-b bg-transparent px-0 py-3 text-sm text-[#0D131A] placeholder:text-[#6B655D]/60 transition-colors focus:outline-none ${
                          errors.name
                            ? 'border-red-700 focus:border-red-700'
                            : 'border-[#141C24]/25 focus:border-[#96774E]'
                        }`}
                      />
                      {errors.name && (
                        <p id="error-name" className="mt-1.5 text-xs text-red-800">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-[10px] font-medium tracking-[0.2em] text-[#141C24] uppercase"
                      >
                        Adresse courriel *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value })
                          if (errors.email) setErrors({ ...errors, email: undefined })
                        }}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        placeholder="prenom@exemple.com"
                        className={`mt-2 w-full border-b bg-transparent px-0 py-3 text-sm text-[#0D131A] placeholder:text-[#6B655D]/60 transition-colors focus:outline-none ${
                          errors.email
                            ? 'border-red-700 focus:border-red-700'
                            : 'border-[#141C24]/25 focus:border-[#96774E]'
                        }`}
                      />
                      {errors.email && (
                        <p id="error-email" className="mt-1.5 text-xs text-red-800">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-[10px] font-medium tracking-[0.2em] text-[#141C24] uppercase"
                      >
                        Téléphone *
                      </label>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        autoComplete="tel"
                        required
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value })
                          if (errors.phone) setErrors({ ...errors, phone: undefined })
                        }}
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'error-phone' : undefined}
                        placeholder="+243 ..."
                        className={`mt-2 w-full border-b bg-transparent px-0 py-3 text-sm text-[#0D131A] placeholder:text-[#6B655D]/60 transition-colors focus:outline-none ${
                          errors.phone
                            ? 'border-red-700 focus:border-red-700'
                            : 'border-[#141C24]/25 focus:border-[#96774E]'
                        }`}
                      />
                      {errors.phone && (
                        <p id="error-phone" className="mt-1.5 text-xs text-red-800">
                          {errors.phone}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-typology"
                        className="block text-[10px] font-medium tracking-[0.2em] text-[#141C24] uppercase"
                      >
                        Typologie souhaitée
                      </label>
                      <select
                        id="contact-typology"
                        name="typology"
                        value={selectedTypology}
                        onChange={(e) => onTypologyChange(e.target.value)}
                        className="mt-2 w-full border-b border-[#141C24]/25 bg-transparent px-0 py-3 text-sm text-[#0D131A] transition-colors focus:border-[#96774E] focus:outline-none"
                      >
                        {TYPOLOGY_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-[10px] font-medium tracking-[0.2em] text-[#141C24] uppercase"
                    >
                      Votre message *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      required
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value })
                        if (errors.message) setErrors({ ...errors, message: undefined })
                      }}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'error-message' : undefined}
                      placeholder="Indiquez vos attentes, votre calendrier ou le créneau souhaité pour un appel..."
                      className={`mt-2 w-full resize-y border-b bg-transparent px-0 py-3 text-sm text-[#0D131A] placeholder:text-[#6B655D]/60 transition-colors focus:outline-none ${
                        errors.message
                          ? 'border-red-700 focus:border-red-700'
                          : 'border-[#141C24]/25 focus:border-[#96774E]'
                      }`}
                    />
                    {errors.message && (
                      <p id="error-message" className="mt-1.5 text-xs text-red-800">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="group inline-flex w-full items-center justify-center gap-3 bg-[#0D131A] px-8 py-4 text-[11px] font-medium tracking-[0.22em] text-[#F7F5F0] uppercase transition-all duration-300 hover:bg-[#96774E] hover:text-[#0D131A] sm:w-auto"
                    >
                      <span>Simuler l’envoi de la demande</span>
                      <Send className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
