"use client"

import { motion } from "motion/react"

export function AboutSection() {
  return (
    <section id="sobre-mi" className="relative bg-background">
      <div className="mx-auto max-w-[1400px] px-5 py-24 md:px-10 md:py-36">
        {/* Section label */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-15% 0px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            01 — Sobre mí
          </span>
          <span className="h-px w-16 bg-foreground/20" />
        </motion.div>

        {/* Big editorial quote with word-stagger reveal */}
        <div className="mt-12 max-w-5xl">
          <h2 className="text-balance font-serif text-3xl font-light leading-[1.15] tracking-tight text-foreground md:text-5xl lg:text-6xl">
            {[
              "Mi",
              "dedicación",
              "es",
              "ayudar",
              "a",
              "las",
              "personas",
              "a",
              "superar",
              "diferentes",
              "situaciones",
              "y",
              "llevar",
              "una",
              "vida",
            ].map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
                whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                viewport={{ once: true, margin: "-10% 0px" }}
                transition={{
                  delay: i * 0.04,
                  duration: 0.8,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="inline-block"
              >
                {word}&nbsp;
              </motion.span>
            ))}
            <motion.span
              initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
              whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ delay: 0.7, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
              className="italic text-primary"
            >
              sin bloqueos emocionales
            </motion.span>
            <span>.</span>
          </h2>
        </div>

        {/* Two-column body */}
        <div className="mt-16 grid grid-cols-1 gap-10 border-t border-foreground/10 pt-12 md:grid-cols-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-5"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
              (Quién soy)
            </p>
            <p className="mt-5 font-serif text-2xl font-light leading-snug text-foreground md:text-3xl">
              Víctor Domingo Mayo,
              <br />
              <span className="text-foreground/60">Psicólogo General Sanitario.</span>
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="md:col-span-7"
          >
            <p className="text-pretty text-lg leading-relaxed text-foreground/80 md:text-xl md:leading-[1.55]">
              Dentro de un ambiente seguro y confidencial, pongo a tu disposición mis
              conocimientos para que, mediante una manera personalizada y a través de un
              enfoque integral basado en la evidencia, podamos mejorar tu situación vital
              dotándote de herramientas específicas para tu caso.
            </p>

            <motion.ul
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-10% 0px" }}
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.1, delayChildren: 0.3 } },
              }}
              className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-md border border-foreground/10 bg-foreground/10 sm:grid-cols-3"
            >
              {[
                { k: "Enfoque", v: "Integral" },
                { k: "Espacio", v: "Confidencial" },
                { k: "Método", v: "Personalizado" },
              ].map((item) => (
                <motion.li
                  key={item.k}
                  variants={{
                    hidden: { opacity: 0, y: 20 },
                    visible: {
                      opacity: 1,
                      y: 0,
                      transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
                    },
                  }}
                  whileHover={{ y: -4 }}
                  className="bg-background p-6 transition-colors hover:bg-secondary"
                >
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                    {item.k}
                  </p>
                  <p className="mt-3 font-serif text-2xl font-light text-foreground">
                    {item.v}
                  </p>
                </motion.li>
              ))}
            </motion.ul>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
