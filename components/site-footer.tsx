"use client"

import Image from "next/image"
import Link from "next/link"
import { useRef } from "react"
import { motion, useScroll, useTransform } from "motion/react"

export function SiteFooter() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end end"],
  })

  const wordmarkY = useTransform(scrollYProgress, [0, 1], ["20%", "0%"])
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.4, 1], [0.3, 0.7, 1])

  return (
    <footer ref={ref} className="relative overflow-hidden bg-background">
      <div className="mx-auto max-w-[1400px] px-5 pt-20 md:px-10 md:pt-28">
        {/* Top grid */}
        <div className="grid grid-cols-1 gap-12 border-t border-foreground/15 pt-12 md:grid-cols-12 md:gap-10 md:pt-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8 }}
            className="md:col-span-5"
          >
            <Link href="#inicio" className="flex items-center gap-3" aria-label="Inicio">
              <Image
                src="/victor-logo.jpeg"
                alt=""
                width={44}
                height={44}
                className="h-10 w-10 rounded-sm object-contain"
              />
              <span className="font-serif text-xl text-foreground">Víctor Domingo Mayo</span>
            </Link>
            <p className="mt-6 max-w-md text-pretty leading-relaxed text-foreground/70">
              Psicólogo General Sanitario. Acompañamiento personalizado, basado en la
              evidencia, en un entorno seguro y confidencial.
            </p>
            <a
              href="#contacto"
              className="mt-8 inline-flex items-center gap-2 font-serif text-2xl font-light italic text-primary underline underline-offset-8 hover:no-underline"
            >
              Reservar primera consulta
            </a>
          </motion.div>

          {[
            {
              title: "Navegación",
              span: 3,
              items: [
                { label: "Sobre mí", href: "/#sobre-mi" },
                { label: "Filosofía", href: "/#filosofia" },
                { label: "Cómo ayudo", href: "/#como-ayudo" },
                { label: "Proceso", href: "/#proceso" },
                { label: "FAQ", href: "/#faq" },
                { label: "Contacto", href: "/#contacto" },
              ],
            },
            {
              title: "Social",
              span: 2,
              items: [
                {
                  label: "Instagram",
                  href: "https://instagram.com/victordomingomayo",
                  external: true,
                },
                {
                  label: "Email",
                  href: "mailto:info@victordomingomayo.com",
                },
              ],
            },
            {
              title: "Legal",
              span: 2,
              items: [
                { label: "Aviso Legal", href: "/aviso-legal" },
                { label: "Privacidad", href: "/aviso-legal#privacidad" },
                { label: "Cookies", href: "/aviso-legal#cookies" },
              ],
            },
          ].map((col, i) => (
            <motion.div
              key={col.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-10% 0px" }}
              transition={{ duration: 0.7, delay: 0.1 + i * 0.08 }}
              className={`md:col-span-${col.span}`}
            >
              <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                {col.title}
              </p>
              <ul className="mt-5 space-y-3 text-base text-foreground/80">
                {col.items.map((item) => (
                  <li key={item.label}>
                    <a
                      href={item.href}
                      target={(item as { external?: boolean }).external ? "_blank" : undefined}
                      rel={(item as { external?: boolean }).external ? "noopener noreferrer" : undefined}
                      className="hover:text-foreground"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        {/* Bottom row */}
        <div className="mt-16 flex flex-col items-start justify-between gap-3 border-t border-foreground/15 py-6 sm:flex-row sm:items-center">
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            © 2026 Víctor Domingo Mayo · Todos los derechos reservados
          </p>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
            Online · NIF 78973647L
          </p>
        </div>
      </div>

      {/* Giant SVG wordmark - perfectly fits the viewport width on every screen */}
      <motion.div
        style={{ y: wordmarkY, opacity: wordmarkOpacity }}
        aria-hidden="true"
        className="pointer-events-none mt-4 select-none overflow-hidden"
      >
        <svg
          viewBox="0 0 1000 200"
          preserveAspectRatio="xMidYMid meet"
          className="block h-auto w-full"
          role="presentation"
        >
          <text
            x="500"
            y="150"
            textAnchor="middle"
            className="fill-primary"
            style={{
              fontFamily: "var(--font-serif)",
              fontSize: "180px",
              fontWeight: 300,
              letterSpacing: "-6px",
            }}
          >
            Víctor Domingo
          </text>
        </svg>
      </motion.div>
    </footer>
  )
}
