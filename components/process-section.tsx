"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"

const STEPS = [
  {
    n: "01",
    t: "Primer contacto",
    d: "Escríbeme por email o por el formulario contándome muy brevemente qué te trae. Te respondo en menos de 24 horas con disponibilidad.",
    duration: "5 min",
  },
  {
    n: "02",
    t: "Sesión de valoración",
    d: "Una primera sesión online de 60 minutos para conocernos, escuchar lo que te ocurre y ver si encajamos. Sin compromiso posterior.",
    duration: "60 min",
  },
  {
    n: "03",
    t: "Diseño del proceso",
    d: "Definimos juntos objetivos, frecuencia y duración estimada. Cada proceso se construye a tu medida, no a la inversa.",
    duration: "Conjunto",
  },
  {
    n: "04",
    t: "Sesiones regulares",
    d: "Trabajamos semanal o quincenalmente, según lo definido. Cada sesión combina escucha, intervención y herramientas concretas.",
    duration: "Semanal",
  },
  {
    n: "05",
    t: "Cierre y autonomía",
    d: "Cuando los objetivos se consolidan, espaciamos las sesiones y cerramos el proceso. El éxito es que dejes de necesitarme.",
    duration: "Acordado",
  },
]

function BrainwaveTrack() {
  const path =
    "M 0 50 Q 50 20 100 50 T 200 50 T 300 50 T 400 50 T 500 50 T 600 50 T 700 50 T 800 50 T 900 50 T 1000 50"
  return (
    <svg
      viewBox="0 0 1000 100"
      preserveAspectRatio="none"
      className="absolute left-0 top-0 h-full w-full text-primary/25"
      aria-hidden="true"
    >
      <motion.path
        d={path}
        fill="none"
        stroke="currentColor"
        strokeWidth="1"
        strokeLinecap="round"
        initial={{ pathLength: 0, opacity: 0 }}
        whileInView={{ pathLength: 1, opacity: 1 }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 3, ease: [0.22, 1, 0.36, 1] }}
      />
    </svg>
  )
}

export function ProcessSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const trackProgress = useTransform(scrollYProgress, [0.1, 0.85], ["0%", "100%"])

  return (
    <section
      ref={ref}
      id="proceso"
      className="relative overflow-hidden bg-secondary py-24 md:py-36"
    >
      <div className="mx-auto max-w-[1400px] px-5 md:px-10">
        {/* Header */}
        <div className="grid grid-cols-12 gap-x-6 md:gap-x-10">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.6 }}
            className="col-span-12 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
          >
            (Proceso / 05)
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="col-span-12 mt-4 text-balance font-serif text-4xl font-light leading-[0.95] tracking-tight text-foreground md:col-span-9 md:text-6xl lg:text-7xl"
          >
            De escribirme a sentirte mejor,{" "}
            <em className="italic text-primary">paso a paso</em>.
          </motion.h2>
        </div>

        {/* Animated wave track on desktop */}
        <div className="relative mt-20 hidden h-24 md:block">
          <BrainwaveTrack />
          <motion.span
            style={{ width: trackProgress }}
            className="absolute left-0 top-1/2 h-px -translate-y-1/2 bg-foreground"
            aria-hidden="true"
          />
        </div>

        {/* Steps */}
        <ol className="mt-12 grid grid-cols-1 gap-px overflow-hidden rounded-md bg-foreground/10 md:mt-8 md:grid-cols-5">
          {STEPS.map((s, i) => (
            <motion.li
              key={s.n}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="group relative flex flex-col gap-6 bg-secondary p-6 transition-colors hover:bg-background md:p-7"
            >
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-primary">
                  {s.n}
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  {s.duration}
                </span>
              </div>
              <h3
                className="font-serif text-xl font-light leading-tight text-foreground md:text-[22px]"
                style={{ fontVariationSettings: "'SOFT' 50" }}
              >
                {s.t}
              </h3>
              <p className="text-pretty text-sm leading-relaxed text-foreground/70">
                {s.d}
              </p>
              <motion.span
                aria-hidden="true"
                className="mt-auto block h-px w-8 bg-primary/40"
                whileInView={{ width: "100%" }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 1, delay: i * 0.1 + 0.3, ease: "easeOut" }}
              />
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  )
}
