"use client"

import Image from "next/image"
import { useRef, useState } from "react"
import { AnimatePresence, motion, useScroll, useTransform } from "motion/react"

type Area = {
  n: string
  k: string
  d: string
}

const AREAS: Area[] = [
  {
    n: "01",
    k: "Ansiedad y estrés",
    d: "Manejo de la ansiedad, ataques de pánico, estrés laboral y agotamiento. Recuperar la calma, regular el sistema nervioso y construir herramientas duraderas para sostener el día a día.",
  },
  {
    n: "02",
    k: "Procesos de cambio",
    d: "Acompañamiento en transiciones vitales: cambios profesionales, duelo, separaciones, decisiones difíciles. Un espacio para resignificar lo que dejas atrás y abrir lo que viene.",
  },
  {
    n: "03",
    k: "Relaciones y vínculos",
    d: "Dificultades de pareja, conflictos familiares, vínculos disfuncionales y patrones que se repiten. Mirar de cerca cómo te relacionas para vincularte desde un lugar más sano.",
  },
  {
    n: "04",
    k: "Autoestima e identidad",
    d: "Trabajo profundo sobre la imagen de uno mismo, la autoexigencia y los mandatos heredados. Reconstruir una identidad coherente y un diálogo interno más amable.",
  },
]

export function HeroSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  })

  const titleY = useTransform(scrollYProgress, [0, 1], ["0%", "-25%"])
  const titleOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0])
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.08])

  const [openArea, setOpenArea] = useState<string | null>("01")

  const headlineParts = [
    { text: "Retoma", italic: false, primary: false },
    { text: "las riendas", italic: false, primary: false },
    { text: "de tu vida", italic: true, primary: true },
  ]

  return (
    <section
      ref={ref}
      id="inicio"
      className="relative min-h-[100svh] overflow-hidden bg-background pt-20 md:pt-24"
    >
      {/* Top metadata strip */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.7 }}
        className="mx-auto flex max-w-[1400px] items-center justify-between px-5 pb-8 md:px-10 md:pb-10"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          Psicólogo Sanitario · Col. AO13492
        </span>
        <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
          <span className="relative flex h-1.5 w-1.5">
            <span className="absolute inset-0 animate-ping rounded-full bg-primary opacity-60" />
            <span className="relative h-1.5 w-1.5 rounded-full bg-primary" />
          </span>
          Consulta Online
        </span>
      </motion.div>

      {/* Main grid: headline + portrait side by side */}
      <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-x-6 gap-y-10 px-5 md:gap-x-10 md:px-10">
        {/* Headline - left */}
        <motion.div
          style={{ y: titleY, opacity: titleOpacity }}
          className="col-span-12 md:col-span-7 lg:col-span-8"
        >
          <h1 className="text-balance font-serif text-[16vw] font-light leading-[0.92] tracking-[-0.03em] text-foreground sm:text-[12vw] md:text-[9.5vw] lg:text-[8.4vw]">
            {headlineParts.map((part, i) => (
              <span key={i} className="block overflow-hidden">
                <motion.span
                  initial={{ y: "110%" }}
                  animate={{ y: "0%" }}
                  transition={{
                    delay: 0.2 + i * 0.12,
                    duration: 1,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={`inline-block ${part.italic ? "italic" : ""} ${part.primary ? "text-primary" : ""}`}
                  style={part.italic ? { fontVariationSettings: "'SOFT' 50, 'WONK' 1" } : undefined}
                >
                  {part.text}
                  {i === 2 ? "." : ""}
                </motion.span>
              </span>
            ))}
          </h1>

          {/* Areas accordion */}
          <motion.ul
            initial="hidden"
            animate="visible"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.08, delayChildren: 1.1 } },
            }}
            className="mt-10 border-t border-foreground/15"
          >
            {AREAS.map((item) => {
              const isOpen = openArea === item.n
              return (
                <motion.li
                  key={item.n}
                  variants={{
                    hidden: { opacity: 0, x: -10 },
                    visible: { opacity: 1, x: 0, transition: { duration: 0.6 } },
                  }}
                  className="border-b border-foreground/10"
                >
                  <button
                    type="button"
                    onClick={() => setOpenArea(isOpen ? null : item.n)}
                    aria-expanded={isOpen}
                    aria-controls={`area-${item.n}`}
                    className="group flex w-full items-baseline justify-between py-4 text-left transition-colors"
                  >
                    <span className="flex items-baseline gap-4">
                      <span
                        className={`font-mono text-[10px] uppercase tracking-[0.2em] transition-colors ${
                          isOpen ? "text-primary" : "text-muted-foreground"
                        }`}
                      >
                        {item.n}
                      </span>
                      <span
                        className={`font-serif text-lg font-light transition-all duration-500 group-hover:translate-x-1 md:text-xl ${
                          isOpen ? "text-foreground italic" : "text-foreground"
                        }`}
                        style={isOpen ? { fontVariationSettings: "'SOFT' 50, 'WONK' 1" } : undefined}
                      >
                        {item.k}
                      </span>
                    </span>
                    <motion.span
                      animate={{ rotate: isOpen ? 45 : 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="relative ml-4 flex h-5 w-5 flex-shrink-0 items-center justify-center"
                      aria-hidden="true"
                    >
                      <span className="absolute h-px w-4 bg-foreground/60" />
                      <span className="absolute h-4 w-px bg-foreground/60" />
                    </motion.span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={`area-${item.n}`}
                        key="content"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{
                          height: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                          opacity: { duration: 0.35 },
                        }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-12 gap-4 pb-6 pl-0 pt-1 sm:pl-12">
                          <p className="col-span-12 max-w-xl text-pretty text-sm leading-relaxed text-foreground/75 md:col-span-10 md:text-[15px]">
                            {item.d}
                          </p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.li>
              )
            })}
          </motion.ul>
        </motion.div>

        {/* Portrait - right */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 md:col-span-5 lg:col-span-4"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-md bg-muted md:aspect-[3/4]">
            <motion.div style={{ y: imageY, scale: imageScale }} className="absolute inset-0">
              <Image
                src="/victor-foto.jpeg"
                alt="Retrato de Víctor Domingo Mayo, psicólogo general sanitario"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
                priority
              />
            </motion.div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-foreground/45 via-transparent to-foreground/15" />

            {/* Bottom name */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.4, duration: 0.7 }}
              className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-background"
            >
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] opacity-70">
                  Psicólogo
                </p>
                <p className="mt-1 font-serif text-xl leading-tight md:text-2xl">
                  Víctor Domingo
                </p>
              </div>
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-background/15 backdrop-blur-md">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-background" />
              </span>
            </motion.div>
          </div>

          {/* Caption under portrait */}
          <div className="mt-4 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            <span>Sesión / Online</span>
            <span>60 min</span>
          </div>
        </motion.div>
      </div>

      {/* Bottom row: descriptor + CTAs + stats */}
      <div className="mx-auto mt-12 grid max-w-[1400px] grid-cols-12 gap-x-6 gap-y-10 px-5 pb-16 md:mt-16 md:gap-x-10 md:px-10 md:pb-20">
        {/* Descriptor + CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="col-span-12 md:col-span-6 lg:col-span-5"
        >
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            (Sobre el proceso)
          </p>
          <p className="mt-4 max-w-md text-pretty text-base leading-relaxed text-foreground/80 md:text-[17px]">
            Acompañamiento psicológico personalizado, con enfoque integral y basado en la
            evidencia. Un espacio donde la escucha precede al consejo.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <motion.a
              href="#contacto"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="group inline-flex items-center gap-3 rounded-full bg-foreground px-6 py-3 text-sm text-background transition-colors hover:bg-primary"
            >
              Reservar consulta
              <svg
                className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
              >
                <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </motion.a>
            <motion.a
              href="#como-ayudo"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-2 rounded-full border border-foreground/20 px-6 py-3 text-sm text-foreground transition-colors hover:border-foreground"
            >
              Áreas de trabajo
            </motion.a>
          </div>
        </motion.div>

        {/* Stats */}
        <motion.div
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08, delayChildren: 1.4 } },
          }}
          className="col-span-12 md:col-span-6 md:col-start-7 lg:col-span-6 lg:col-start-7"
        >
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-t border-foreground/15 pt-8 sm:grid-cols-4">
            {[
              { k: "Modalidad", v: "Online", v2: "exclusivamente" },
              { k: "Enfoque", v: "Integral", v2: "evidencia" },
              { k: "Trato", v: "Confidencial", v2: "humano" },
              { k: "Sesiones", v: "60 min", v2: "individuales" },
            ].map((item) => (
              <motion.div
                key={item.k}
                variants={{
                  hidden: { opacity: 0, y: 20 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
                }}
              >
                <dt className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  {item.k}
                </dt>
                <dd className="mt-2 font-serif text-lg font-light text-foreground md:text-xl">
                  {item.v}
                  {item.v2 && (
                    <>
                      <br />
                      <span className="text-foreground/60">{item.v2}</span>
                    </>
                  )}
                </dd>
              </motion.div>
            ))}
          </dl>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 0.8 }}
        className="pointer-events-none absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-2 md:flex"
      >
        <motion.span
          animate={{ opacity: [0.4, 1, 0.4] }}
          transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
        >
          Desliza
        </motion.span>
        <motion.span
          animate={{ scaleY: [0.4, 1, 0.4] }}
          transition={{ duration: 2.5, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
          style={{ originY: 0 }}
          className="block h-10 w-px bg-gradient-to-b from-foreground/40 to-transparent"
        />
      </motion.div>
    </section>
  )
}
