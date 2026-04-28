"use client"

import { useState } from "react"
import { AnimatePresence, motion } from "motion/react"

const FAQ = [
  {
    q: "¿Las sesiones son siempre online?",
    a: "Sí. Trabajo de forma exclusivamente online mediante videollamada segura, lo que me permite acompañarte estés donde estés y mantener una continuidad estable en tu proceso. No hay atención presencial.",
  },
  {
    q: "¿Cuánto dura una sesión y con qué frecuencia?",
    a: "Cada sesión dura 60 minutos. Lo habitual al inicio es una frecuencia semanal; conforme avanzamos, lo común es espaciar a quincenal y luego mensual hasta el cierre del proceso.",
  },
  {
    q: "¿Cuánto tiempo dura un proceso terapéutico?",
    a: "Depende de cada persona y motivo de consulta. Procesos breves pueden cerrarse en 8-12 sesiones; otros más profundos requieren un acompañamiento de varios meses. Lo definimos juntos en la sesión de valoración.",
  },
  {
    q: "¿Qué enfoque utilizas?",
    a: "Trabajo desde un enfoque integrador basado en la evidencia. Combino herramientas cognitivo-conductuales, de tercera generación (mindfulness, ACT) y un trabajo profundo sobre el origen relacional de los patrones, eligiendo lo más adecuado para ti.",
  },
  {
    q: "¿Cómo es la primera sesión?",
    a: "Es una sesión de valoración de 60 minutos donde escucho lo que te trae, exploro tu historia y construimos juntos una primera comprensión. Al terminar, te explico cómo veo el caso y, si decidimos seguir, definimos objetivos y plan.",
  },
  {
    q: "¿Es confidencial todo lo que cuento?",
    a: "Absolutamente. Toda la información compartida está protegida por el secreto profesional y por la normativa de protección de datos (RGPD). Solo se rompe en supuestos legales muy concretos como riesgo grave para tu vida o la de terceros.",
  },
  {
    q: "¿Cómo se gestionan los pagos?",
    a: "Las sesiones se abonan por adelantado mediante transferencia o pago digital. Recibes factura. Cancelar con menos de 24h de antelación supone el cobro del 100% de la sesión.",
  },
]

export function FaqSection() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-background py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        <div className="grid grid-cols-12 gap-x-6 gap-y-10 md:gap-x-10">
          {/* Sticky header */}
          <div className="col-span-12 md:col-span-5">
            <div className="md:sticky md:top-32">
              <motion.p
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ duration: 0.6 }}
                className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
              >
                (FAQ / 06)
              </motion.p>
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                className="mt-4 text-balance font-serif text-4xl font-light leading-[1] tracking-tight text-foreground md:text-5xl lg:text-6xl"
              >
                Preguntas{" "}
                <em className="italic text-primary">frecuentes</em>.
              </motion.h2>
              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true, margin: "-15% 0px" }}
                transition={{ duration: 0.9, delay: 0.2 }}
                className="mt-6 max-w-sm text-pretty leading-relaxed text-foreground/70"
              >
                Lo que normalmente preguntan antes de la primera sesión. Si tienes
                cualquier otra duda, escríbeme directamente.
              </motion.p>
              <a
                href="mailto:info@victordomingomayo.com"
                className="mt-8 inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-primary transition-colors hover:text-foreground"
              >
                info@victordomingomayo.com
                <svg
                  className="h-3 w-3"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M7 17L17 7M9 7h8v8" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
          </div>

          {/* Accordion */}
          <ul className="col-span-12 md:col-span-7 md:border-t md:border-foreground/15">
            {FAQ.map((item, i) => {
              const isOpen = open === i
              return (
                <motion.li
                  key={item.q}
                  initial={{ opacity: 0, y: 12 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-5% 0px" }}
                  transition={{ duration: 0.6, delay: i * 0.05 }}
                  className="border-b border-foreground/15"
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-baseline justify-between gap-4 py-6 text-left md:py-7"
                  >
                    <span className="flex items-baseline gap-4">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={`text-pretty font-serif text-xl font-light leading-tight transition-colors md:text-2xl ${
                          isOpen ? "text-primary italic" : "text-foreground"
                        }`}
                        style={isOpen ? { fontVariationSettings: "'SOFT' 50, 'WONK' 1" } : undefined}
                      >
                        {item.q}
                      </span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      aria-hidden="true"
                      className="relative flex h-5 w-5 flex-shrink-0 items-center justify-center"
                    >
                      <span className="absolute h-px w-4 bg-foreground/60" />
                      <span className="absolute h-4 w-px bg-foreground/60" />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.35 },
                        }}
                        className="overflow-hidden"
                      >
                        <p className="max-w-xl pb-6 pl-10 text-pretty text-[15px] leading-relaxed text-foreground/75 md:pb-7">
                          {item.a}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
