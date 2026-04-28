"use client"

import { useRef } from "react"
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  useVelocity,
  useMotionValue,
  useAnimationFrame,
  wrap,
} from "motion/react"

const words = [
  "Escucha",
  "Acompañamiento",
  "Crecimiento",
  "Bienestar",
  "Equilibrio",
  "Autoconocimiento",
  "Serenidad",
  "Cambio",
]

interface MarqueeBandProps {
  baseVelocity?: number
}

export function MarqueeBand({ baseVelocity = -2.2 }: MarqueeBandProps) {
  const baseX = useMotionValue(0)
  const { scrollY } = useScroll()
  const scrollVelocity = useVelocity(scrollY)
  const smoothVelocity = useSpring(scrollVelocity, {
    damping: 50,
    stiffness: 400,
  })
  const velocityFactor = useTransform(smoothVelocity, [0, 1000], [0, 5], {
    clamp: false,
  })

  const x = useTransform(baseX, (v) => `${wrap(-25, -75, v)}%`)

  const directionFactor = useRef<number>(1)
  useAnimationFrame((_t, delta) => {
    let moveBy = directionFactor.current * baseVelocity * (delta / 1000)
    if (velocityFactor.get() < 0) {
      directionFactor.current = -1
    } else if (velocityFactor.get() > 0) {
      directionFactor.current = 1
    }
    moveBy += directionFactor.current * moveBy * velocityFactor.get()
    baseX.set(baseX.get() + moveBy)
  })

  return (
    <section
      aria-hidden="true"
      className="relative overflow-hidden border-y border-foreground/10 bg-background py-10 md:py-14"
    >
      <motion.div className="flex w-max flex-nowrap whitespace-nowrap will-change-transform" style={{ x }}>
        {[...Array(4)].map((_, repeat) => (
          <ul
            key={repeat}
            className="flex shrink-0 items-center gap-12 pr-12 md:gap-20 md:pr-20"
          >
            {words.map((w, i) => (
              <li key={`${repeat}-${i}`} className="flex items-center gap-12 md:gap-20">
                <span className="whitespace-nowrap font-serif text-5xl font-light italic text-foreground/90 md:text-7xl lg:text-8xl">
                  {w}
                </span>
                <span
                  className="inline-block h-2 w-2 shrink-0 rounded-full bg-primary"
                  aria-hidden="true"
                />
              </li>
            ))}
          </ul>
        ))}
      </motion.div>
    </section>
  )
}
