"use client"

import type React from "react"
import { useState } from "react"
import { motion } from "motion/react"

export function ContactSection() {
  const [status, setStatus] = useState<"idle" | "submitting" | "sent">("idle")

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setStatus("submitting")
    setTimeout(() => setStatus("sent"), 900)
  }

  return (
    <section id="contacto" className="relative bg-background">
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
                03 — Contacto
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
                  Hablemos.
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  initial={{ y: "110%" }}
                  whileInView={{ y: "0%" }}
                  viewport={{ once: true, margin: "-15% 0px" }}
                  transition={{ delay: 0.12, duration: 1, ease: [0.22, 1, 0.36, 1] }}
                  className="inline-block"
                >
                  <em className="italic text-primary">Tu primer paso</em> hacia el cambio.
                </motion.span>
              </span>
            </h2>
          </div>
        </div>

        {/* Form */}
        <div className="mt-20 grid grid-cols-1 gap-12 border-t border-foreground/15 pt-12 md:grid-cols-12 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8 }}
            className="md:col-span-4"
          >
            <p className="text-pretty text-base leading-relaxed text-foreground/75">
              Cuéntame brevemente qué te ocurre y cuándo te vendría bien una primera consulta.
              Te responderé personalmente en menos de 48 horas.
            </p>

            <ul className="mt-10 space-y-6">
              <li>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Instagram
                </p>
                <a
                  href="https://instagram.com/victordomingomayo"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-2 inline-flex items-center gap-2 font-serif text-2xl font-light text-foreground transition-colors hover:text-primary"
                >
                  @victordomingomayo
                  <svg
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M7 17L17 7M17 7H8M17 7V16" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </a>
              </li>
              <li>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Confidencialidad
                </p>
                <p className="mt-2 font-serif text-2xl font-light text-foreground">
                  Toda comunicación es privada.
                </p>
              </li>
              <li>
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground">
                  Horario
                </p>
                <p className="mt-2 font-serif text-2xl font-light text-foreground">
                  Lun — Vie / 10h — 20h
                </p>
              </li>
            </ul>
          </motion.div>

          <motion.form
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-10% 0px" }}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="md:col-span-8"
            aria-label="Formulario de contacto"
          >
            <div className="space-y-10">
              <div className="grid grid-cols-1 gap-x-10 gap-y-10 md:grid-cols-2">
                <FloatField id="name" label="Nombre" type="text" autoComplete="name" />
                <FloatField id="email" label="Email" type="email" autoComplete="email" />
              </div>

              <FloatField id="message" label="Mensaje" textarea />
            </div>

            <div className="mt-10 flex flex-col items-start justify-between gap-6 border-t border-foreground/15 pt-8 sm:flex-row sm:items-center">
              <p className="max-w-md text-xs leading-relaxed text-muted-foreground">
                Al enviar aceptas la{" "}
                <a
                  href="#privacidad"
                  className="underline-offset-4 hover:text-foreground hover:underline"
                >
                  Política de Privacidad
                </a>
                .
              </p>
              <motion.button
                type="submit"
                disabled={status !== "idle"}
                whileHover={{ scale: status === "idle" ? 1.03 : 1 }}
                whileTap={{ scale: 0.97 }}
                className="group inline-flex items-center gap-3 rounded-full bg-foreground px-7 py-4 text-sm text-background transition-colors hover:bg-primary disabled:opacity-70"
              >
                {status === "sent" ? "Mensaje enviado" : status === "submitting" ? "Enviando…" : "Enviar mensaje"}
                <motion.svg
                  animate={status === "sent" ? { rotate: 45 } : { rotate: 0 }}
                  transition={{ duration: 0.4 }}
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M5 12h14M13 5l7 7-7 7" strokeLinecap="round" strokeLinejoin="round" />
                </motion.svg>
              </motion.button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  )
}

function FloatField({
  id,
  label,
  type = "text",
  autoComplete,
  textarea = false,
}: {
  id: string
  label: string
  type?: string
  autoComplete?: string
  textarea?: boolean
}) {
  const [focused, setFocused] = useState(false)

  return (
    <div className="group relative">
      <label
        htmlFor={id}
        className="mb-3 block font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground"
      >
        {label}
      </label>
      <div className="relative">
        {textarea ? (
          <textarea
            id={id}
            name={id}
            required
            rows={4}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="w-full resize-none border-b border-foreground/30 bg-transparent pb-3 font-serif text-xl text-foreground placeholder:text-foreground/30 focus:outline-none md:text-2xl"
            placeholder="Cuéntame qué te ocurre…"
          />
        ) : (
          <input
            id={id}
            name={id}
            type={type}
            autoComplete={autoComplete}
            required
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            className="w-full border-b border-foreground/30 bg-transparent pb-3 font-serif text-xl text-foreground placeholder:text-foreground/30 focus:outline-none md:text-2xl"
            placeholder=" "
          />
        )}
        {/* Animated focus underline */}
        <motion.span
          initial={false}
          animate={{ scaleX: focused ? 1 : 0 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          style={{ originX: 0 }}
          className="absolute inset-x-0 -bottom-px block h-px bg-foreground"
          aria-hidden="true"
        />
      </div>
    </div>
  )
}
