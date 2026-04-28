"use client"

import Image from "next/image"
import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"

export function ClosingSection() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  })

  const logoY = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"])
  const logoRotate = useTransform(scrollYProgress, [0, 1], [-6, 6])
  const logoScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.85, 1, 1.1])

  return (
    <section
      ref={ref}
      className="relative overflow-hidden bg-foreground text-background"
    >
      {/* Background floating logo with parallax */}
      <motion.div
        style={{ y: logoY, rotate: logoRotate, scale: logoScale }}
        className="pointer-events-none absolute right-[-10%] top-1/2 z-0 h-[55vw] w-[55vw] max-h-[700px] max-w-[700px] -translate-y-1/2 opacity-15"
      >
        <Image
          src="/victor-logo.jpeg"
          alt=""
          fill
          sizes="700px"
          className="object-contain mix-blend-screen invert"
        />
      </motion.div>

      <div className="relative z-10 mx-auto max-w-[1400px] px-5 py-28 md:px-10 md:py-44">
        <div className="flex flex-col items-center text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -10 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true, margin: "-15% 0px" }}
            transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          >
            <Image
              src="/victor-logo.jpeg"
              alt="Logo Víctor Domingo Mayo"
              width={120}
              height={120}
              className="h-20 w-20 rounded-md bg-background object-contain p-2 md:h-24 md:w-24"
            />
          </motion.div>

          <p className="mt-12 max-w-5xl text-balance font-serif text-3xl font-light leading-[1.15] tracking-tight md:text-5xl lg:text-6xl">
            {[
              "Si estás buscando un lugar en el que puedas ",
              <em key="em" className="italic text-background/70">retomar las riendas de tu vida</em>,
              " y tener un crecimiento personal,",
              " has llegado al sitio correcto.",
            ].map((chunk, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  delay: i * 0.15,
                  duration: 1,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                {chunk}
              </motion.span>
            ))}
          </p>

          <motion.a
            href="#contacto"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ delay: 0.7, duration: 0.8 }}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="group mt-14 inline-flex items-center gap-3 rounded-full border border-background/30 px-7 py-4 text-sm tracking-wide transition-colors hover:border-background hover:bg-background hover:text-foreground"
          >
            Empezar mi proceso
            <svg
              className="h-4 w-4 transition-transform group-hover:translate-x-1"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
            >
              <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </motion.a>
        </div>
      </div>
    </section>
  )
}
