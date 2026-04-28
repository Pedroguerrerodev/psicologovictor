"use client"

import Image from "next/image"
import Link from "next/link"
import { useEffect, useState } from "react"
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from "motion/react"

const links = [
  { href: "#sobre-mi", label: "Sobre mí", num: "01" },
  { href: "#como-ayudo", label: "Cómo ayudo", num: "02" },
  { href: "#contacto", label: "Contacto", num: "03" },
]

export function SiteNavbar() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollY } = useScroll()

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 24)
  })

  useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [open])

  return (
    <>
      <motion.header
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-x-0 top-0 z-50"
      >
        <motion.div
          animate={{
            backgroundColor: scrolled
              ? "color-mix(in oklab, var(--background) 70%, transparent)"
              : "color-mix(in oklab, var(--background) 0%, transparent)",
            backdropFilter: scrolled ? "blur(20px) saturate(160%)" : "blur(0px) saturate(100%)",
            WebkitBackdropFilter: scrolled ? "blur(20px) saturate(160%)" : "blur(0px) saturate(100%)",
            borderColor: scrolled
              ? "color-mix(in oklab, var(--foreground) 8%, transparent)"
              : "color-mix(in oklab, var(--foreground) 0%, transparent)",
          }}
          transition={{ duration: 0.45, ease: "easeOut" }}
          className="border-b"
        >
          <div className="mx-auto flex h-16 max-w-[1400px] items-center justify-between px-5 md:h-20 md:px-10">
            <Link
              href="#inicio"
              className="relative z-50 flex items-center gap-3"
              aria-label="Inicio"
              onClick={() => setOpen(false)}
            >
              <motion.span
                whileHover={{ rotate: -8, scale: 1.06 }}
                transition={{ type: "spring", stiffness: 320, damping: 18 }}
                className="inline-block"
              >
                <Image
                  src="/victor-logo.jpeg"
                  alt=""
                  width={36}
                  height={36}
                  className="h-8 w-8 rounded-sm object-contain md:h-9 md:w-9"
                  priority
                />
              </motion.span>
              <span className="hidden font-serif text-base text-foreground sm:inline">
                Víctor Domingo Mayo
              </span>
            </Link>

            <nav
              className="hidden items-center gap-10 md:flex"
              aria-label="Navegación principal"
            >
              {links.map((l) => (
                <a
                  key={l.href}
                  href={l.href}
                  className="group relative text-sm tracking-wide text-foreground/80 transition-colors hover:text-foreground"
                >
                  <span className="mr-1 font-mono text-[10px] text-muted-foreground">
                    {l.num}
                  </span>
                  {l.label}
                  <span className="absolute -bottom-1 left-0 h-px w-0 bg-primary transition-all duration-500 group-hover:w-full" />
                </a>
              ))}
            </nav>

            <div className="flex items-center gap-3">
              <a
                href="#contacto"
                className="hidden rounded-full border border-foreground/20 bg-background/60 px-5 py-2 text-sm tracking-wide text-foreground backdrop-blur-md transition-all hover:border-foreground hover:bg-foreground hover:text-background md:inline-flex"
              >
                Pedir cita
              </a>

              <button
                type="button"
                className="relative z-[70] inline-flex h-11 w-11 items-center justify-center rounded-full border border-foreground/20 bg-background/60 backdrop-blur-md transition-colors md:hidden"
                aria-label={open ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={open}
                onClick={() => setOpen((v) => !v)}
              >
                <span className="relative block h-3 w-5">
                  <motion.span
                    animate={{
                      y: open ? 5 : 0,
                      rotate: open ? 45 : 0,
                      backgroundColor: open ? "var(--background)" : "var(--foreground)",
                    }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute left-0 top-0 block h-px w-full"
                  />
                  <motion.span
                    animate={{
                      y: open ? -6 : 0,
                      rotate: open ? -45 : 0,
                      backgroundColor: open ? "var(--background)" : "var(--foreground)",
                    }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute bottom-0 left-0 block h-px w-full"
                  />
                </span>
              </button>
            </div>
          </div>
        </motion.div>
      </motion.header>

      {/* Full-screen mobile menu with circular reveal */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 36px) 36px)" }}
            animate={{ clipPath: "circle(160% at calc(100% - 36px) 36px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 36px) 36px)" }}
            transition={{ duration: 0.75, ease: [0.76, 0, 0.24, 1] }}
            className="fixed inset-0 z-[60] bg-foreground text-background md:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Menú móvil"
          >
            <div className="flex h-full flex-col px-5 pb-10 pt-24">
              <motion.button
                type="button"
                onClick={() => setOpen(false)}
                aria-label="Cerrar menú"
                initial={{ opacity: 0, scale: 0.6, rotate: -90 }}
                animate={{ opacity: 1, scale: 1, rotate: 0 }}
                exit={{ opacity: 0, scale: 0.6, rotate: 90 }}
                transition={{ delay: 0.35, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                whileHover={{ rotate: 90, scale: 1.05 }}
                whileTap={{ scale: 0.92 }}
                className="absolute right-5 top-5 z-[80] inline-flex h-12 w-12 items-center justify-center rounded-full border border-background/30 bg-background/5 text-background backdrop-blur-md transition-colors hover:border-background hover:bg-background hover:text-foreground"
              >
                <svg
                  className="h-5 w-5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  aria-hidden="true"
                >
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </motion.button>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="mb-12 font-mono text-[10px] uppercase tracking-[0.2em] text-background/60"
              >
                Navegación
              </motion.p>

              <ul className="flex flex-1 flex-col gap-1">
                {links.map((l, i) => (
                  <li
                    key={l.href}
                    className="overflow-hidden border-b border-background/15"
                  >
                    <motion.a
                      href={l.href}
                      onClick={() => setOpen(false)}
                      initial={{ y: 60, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: 60, opacity: 0 }}
                      transition={{
                        delay: 0.32 + i * 0.08,
                        duration: 0.7,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      whileHover={{ x: 8 }}
                      className="flex items-baseline justify-between py-5"
                    >
                      <span className="font-serif text-5xl font-light leading-none tracking-tight text-background sm:text-6xl">
                        {l.label}
                      </span>
                      <span className="font-mono text-xs text-background/50">
                        {l.num}
                      </span>
                    </motion.a>
                  </li>
                ))}
              </ul>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="mt-10 flex flex-col gap-6"
              >
                <a
                  href="#contacto"
                  onClick={() => setOpen(false)}
                  className="group inline-flex items-center justify-between rounded-full border border-background bg-background px-6 py-4 text-foreground transition-colors"
                >
                  <span className="text-sm tracking-wide">Reservar primera consulta</span>
                  <svg
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>

                <div className="flex items-center justify-between border-t border-background/15 pt-6 text-xs text-background/60">
                  <span>Psicólogo Sanitario</span>
                  <a
                    href="https://instagram.com/victordomingomayo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-background"
                  >
                    @victordomingomayo
                  </a>
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
