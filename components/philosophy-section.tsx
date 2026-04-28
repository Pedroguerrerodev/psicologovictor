"use client"

import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"

const PILLARS = [
  {
    n: "I",
    k: "Escuchar antes de aconsejar",
    d: "El primer trabajo terapéutico es construir un espacio donde puedas hablar sin filtros, sin urgencia y sin juicio.",
  },
  {
    n: "II",
    k: "Mirar el síntoma, comprender la historia",
    d: "Lo que duele no es el problema, sino una señal. Trabajamos contigo para entender qué intenta decirte.",
  },
  {
    n: "III",
    k: "Acompañar, no rescatar",
    d: "El cambio sostenible no se impone, se construye. Mi rol es caminar a tu lado, no caminar por ti.",
  },
  {
    n: "IV",
    k: "Herramientas con criterio",
    d: "Integro distintos enfoques basados en la evidencia eligiendo lo más adecuado para ti, no para mi escuela.",
  },
]

function BreathingPsi() {
  return (
    <motion.svg
      viewBox="0 0 200 200"
      className="absolute -right-12 top-1/2 h-[420px] w-[420px] -translate-y-1/2 text-primary opacity-[0.18] md:right-0 md:h-[560px] md:w-[560px]"
      aria-hidden="true"
      animate={{ scale: [1, 1.04, 1] }}
      transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
    >
      <defs>
        <linearGradient id="psiGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="currentColor" stopOpacity="0.9" />
          <stop offset="100%" stopColor="currentColor" stopOpacity="0.2" />
        </linearGradient>
      </defs>
      {/* Concentric breathing rings */}
      {[60, 75, 90].map((r, i) => (
        <motion.circle
          key={r}
          cx="100"
          cy="100"
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="0.5"
          animate={{ scale: [1, 1.08, 1], opacity: [0.4, 0.1, 0.4] }}
          transition={{
            duration: 5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: i * 0.4,
          }}
          style={{ transformOrigin: "100px 100px" }}
        />
      ))}
      {/* Psi symbol drawn with stroke */}
      <motion.path
        d="M 100 30 L 100 170 M 60 60 Q 60 120 100 120 Q 140 120 140 60"
        fill="none"
        stroke="url(#psiGrad)"
        strokeWidth="2"
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        whileInView={{ pathLength: 1 }}
        viewport={{ once: true, margin: "-15% 0px" }}
        transition={{ duration: 2.4, ease: [0.22, 1, 0.36, 1] }}
      />
    </motion.svg>
  )
}

export function PhilosophySection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })
  const lineHeight = useTransform(scrollYProgress, [0, 0.5], ["0%", "100%"])

  return (
    <section
      ref={ref}
      id="filosofia"
      className="relative overflow-hidden bg-background py-24 md:py-36"
    >
      <BreathingPsi />

      <div className="relative z-10 mx-auto grid max-w-[1400px] grid-cols-12 gap-x-6 gap-y-12 px-5 md:gap-x-10 md:px-10">
        {/* Section header */}
        <div className="col-span-12 md:col-span-4">
          <motion.p
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.6 }}
            className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
          >
            (Filosofía / 04)
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 text-balance font-serif text-4xl font-light leading-[1] tracking-tight text-foreground md:text-5xl lg:text-6xl"
          >
            Cuatro principios que <em className="italic text-primary">sostienen</em> el trabajo.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 0.9, delay: 0.2 }}
            className="mt-6 max-w-sm text-pretty leading-relaxed text-foreground/70"
          >
            No hay una técnica única. Hay una mirada. Una forma de estar contigo en la
            consulta que define todo lo demás.
          </motion.p>
        </div>

        {/* Pillars list with vertical animated line */}
        <div className="relative col-span-12 md:col-span-7 md:col-start-6">
          <motion.span
            style={{ height: lineHeight }}
            className="absolute left-0 top-0 w-px bg-foreground/30"
            aria-hidden="true"
          />
          <ul className="space-y-2">
            {PILLARS.map((p, i) => (
              <motion.li
                key={p.n}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{ duration: 0.8, delay: i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                className="group relative grid grid-cols-12 gap-4 border-b border-foreground/10 py-7 pl-6 last:border-b-0 md:py-8"
              >
                <span className="col-span-2 font-mono text-[10px] uppercase tracking-[0.2em] text-primary md:col-span-1">
                  {p.n}
                </span>
                <h3
                  className="col-span-10 text-pretty font-serif text-2xl font-light leading-tight text-foreground transition-colors group-hover:text-primary md:col-span-5 md:text-[28px]"
                  style={{ fontVariationSettings: "'SOFT' 50, 'WONK' 1" }}
                >
                  <em className="italic">{p.k}</em>
                </h3>
                <p className="col-span-12 text-pretty text-[15px] leading-relaxed text-foreground/70 md:col-span-6">
                  {p.d}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
