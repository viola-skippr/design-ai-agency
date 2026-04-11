"use client"

import { useEffect, useRef, useState } from "react"

function parseValue(value: string): { prefix: string; number: number; suffix: string; decimals: number } {
  const match = value.match(/^([^0-9]*)([0-9.]+)([^0-9]*)$/)
  if (!match) return { prefix: "", number: 0, suffix: value, decimals: 0 }
  const numStr = match[2]
  const decimals = numStr.includes(".") ? numStr.split(".")[1].length : 0
  return { prefix: match[1], number: parseFloat(numStr), suffix: match[3], decimals }
}

export function CountUp({
  value,
  duration = 1500,
  className,
}: {
  value: string
  duration?: number
  className?: string
}) {
  const [display, setDisplay] = useState(value)
  const [hasAnimated, setHasAnimated] = useState(false)
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || hasAnimated) return

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        setHasAnimated(true)

        const { prefix, number, suffix, decimals } = parseValue(value)
        if (number === 0) {
          setDisplay(value)
          return
        }

        const start = performance.now()

        function tick(now: number) {
          const elapsed = now - start
          const progress = Math.min(elapsed / duration, 1)
          const eased = 1 - Math.pow(1 - progress, 3)
          const current = eased * number

          setDisplay(`${prefix}${current.toFixed(decimals)}${suffix}`)

          if (progress < 1) {
            requestAnimationFrame(tick)
          } else {
            setDisplay(value)
          }
        }

        requestAnimationFrame(tick)
      },
      { threshold: 0.3 },
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [value, duration, hasAnimated])

  return (
    <span ref={ref} className={className}>
      {display}
    </span>
  )
}
