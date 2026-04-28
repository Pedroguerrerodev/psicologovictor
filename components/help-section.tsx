"use client"

import { motion } from "motion/react"
import { useState } from "react"

const areas = [
  {
    num: "01",
    title: "Superación de bloqueos emocionales",
    description:
      "Identificamos juntos lo que está deteniendo tu avance —ansiedad, miedo, duelo o pensamientos recurrentes— y trabajamos para liberar esa carga emocional desde la raíz.",
    keywords: ["Ansiedad", "Duelo", "Miedo", "Pensamientos"],
  },
  {
    num: "02",
    title: "Herramientas prácticas para el cambio",
    description:
      "Aprenderás técnicas concretas y aplicables a tu día a día para gestionar emociones, tomar decisiones con claridad y construir hábitos sostenibles.",
    keywords: ["Hábitos", "Gestión emocional", "Decisiones"],
  },
  {
    num: "03",
    title: "Crecimiento personal y autonomía",
    description:
      "Desarrollarás autoconocimiento, autoestima y recursos propios para afrontar los retos de la vida desde un lugar más sereno, pleno y autónomo.",
    keywords: ["Autoestima", "Autoconocimiento", "Plenitud"],
  },
]

export function HelpSection() {
  const [active, setActive] = useState<number | null>(null)

  return (
    <section id="como-ayudo" className="relative bg-secondary/60">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        {/* Section header */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.7 }}
            className="md:col-span-4"
          >
            <div className="flex items-center gap-3">
              <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                02 — Cómo ayudo
              </span>
              <span className="h-px w-16 bg-foreground/20" />
            </div>
          </motion.div>
          <div className="md:col-span-8">
            <h2 className="text-balance font-serif text-4xl font-light leading-[1.05] tracking-tight text-foreground md:text-6xl lg:text-7xl">
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "110%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, margin: "-15% 0px" }}
                  transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  Áreas de
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "110%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, margin: "-15% 0px" }}
                  transition={{ delay: 0.12, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block italic text-primary"
                >
                  acompañamiento.
                </motion.span>
              </span>
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="mt-8 max-w-xl text-pretty text-base leading-relaxed text-foreground/70 md:text-lg"
            >
              Cada proceso es único. Estos son los tres ejes que vertebran el trabajo
              terapéutico que ofrezco a quienes acuden a consulta.
            </motion.p>
          </div>
        </div>

        {/* Areas list with hover-fill */}
        <ul role="list" className="mt-20 border-t border-foreground/15">
          {areas.map((area, i) => (
            <motion.li
              key={area.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ delay: i * 0.08, duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              onHoverStart={() => setActive(i)}
              onHoverEnd={() => setActive(null)}
              className="group relative overflow-hidden border-b border-foreground/15"
            >
              {/* Animated fill backdrop */}
              <motion.span
                aria-hidden="true"
                initial={{ scaleY: 0 }}
                animate={{ scaleY: active === i ? 1 : 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                style={{ originY: 1 }}
                className="absolute inset-0 -z-0 bg-foreground"
              />

              <div className="relative z-10 grid grid-cols-1 items-start gap-6 px-2 py-10 md:grid-cols-12 md:gap-8 md:py-14">
                <div className="md:col-span-1">
                  <motion.span
                    animate={{ color: active === i ? "var(--background)" : "var(--muted-foreground)" }}
                    transition={{ duration: 0.4 }}
                    className="font-mono text-xs"
                  >
                    {area.num}
                  </motion.span>
                </div>

                <div className="md:col-span-5">
                  <motion.h3
                    animate={{ color: active === i ? "var(--background)" : "var(--foreground)" }}
                    transition={{ duration: 0.4 }}
                    className="text-balance font-serif text-3xl font-light leading-[1.1] tracking-tight md:text-4xl lg:text-5xl"
                  >
                    <motion.span
                      animate={{ x: active === i ? 12 : 0 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="inline-block"
                    >
                      {area.title}
                    </motion.span>
                  </motion.h3>
                </div>

                <div className="md:col-span-5">
                  <motion.p
                    animate={{
                      color: active === i
                        ? "color-mix(in oklab, var(--background) 80%, transparent)"
                        : "color-mix(in oklab, var(--foreground) 75%, transparent)",
                    }}
                    transition={{ duration: 0.4 }}
                    className="text-pretty text-base leading-relaxed md:text-lg"
                  >
                    {area.description}
                  </motion.p>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {area.keywords.map((kw) => (
                      <motion.li
                        key={kw}
                        animate={{
                          borderColor:
                            active === i
                              ? "color-mix(in oklab, var(--background) 30%, transparent)"
                              : "color-mix(in oklab, var(--foreground) 20%, transparent)",
                          color:
                            active === i
                              ? "color-mix(in oklab, var(--background) 90%, transparent)"
                              : "color-mix(in oklab, var(--foreground) 70%, transparent)",
                        }}
                        transition={{ duration: 0.4 }}
                        className="rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider"
                      >
                        {kw}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="hidden items-center justify-end md:col-span-1 md:flex">
                  <motion.span
                    animate={{
                      borderColor:
                        active === i
                          ? "var(--background)"
                          : "color-mix(in oklab, var(--foreground) 20%, transparent)",
                      backgroundColor: active === i ? "var(--background)" : "transparent",
                      color: active === i ? "var(--foreground)" : "var(--foreground)",
                      rotate: active === i ? 45 : 0,
                    }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="flex h-10 w-10 items-center justify-center rounded-full border"
                  >
                    <svg
                      className="h-3.5 w-3.5"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                    >
                      <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </motion.span>
                </div>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  )
}
