import { useEffect, useRef, useState } from 'react'
import ShinyText from './ShinyText'

function easeOutCubic(value) {
  return 1 - Math.pow(1 - value, 3)
}

function CountUpNumber({ value, prefix = '', suffix = '', start, delay = 0 }) {
  const [displayValue, setDisplayValue] = useState(0)

  useEffect(() => {
    if (!start) return undefined

    let frameId = 0
    const duration = 1700
    const startAt = performance.now() + delay

    function tick(now) {
      if (now < startAt) {
        frameId = window.requestAnimationFrame(tick)
        return
      }

      const progress = Math.min(1, (now - startAt) / duration)
      setDisplayValue(Math.round(value * easeOutCubic(progress)))

      if (progress < 1) {
        frameId = window.requestAnimationFrame(tick)
      }
    }

    frameId = window.requestAnimationFrame(tick)
    return () => window.cancelAnimationFrame(frameId)
  }, [delay, start, value])

  return (
    <span>
      {prefix}
      {displayValue.toLocaleString('en-US')}
      {suffix}
    </span>
  )
}

export default function StatsSection({
  title = 'Real numbers behind every night',
  subtitle = 'Track ticket sales, event activity, and audience growth through clean live statistics.',
  stats,
}) {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const section = sectionRef.current
    if (!section) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.25 },
    )

    observer.observe(section)
    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} className="space-y-8">
      <div className="max-w-3xl">
        <ShinyText
          text="LIVE PLATFORM STATS"
          speed={4.6}
          color="#A1A1AA"
          shineColor="#CBC3E3"
          spread={110}
          delay={0.2}
          className="text-xs font-semibold uppercase tracking-[0.22em]"
        />
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-zinc-100 sm:text-4xl">{title}</h2>
        <p className="mt-4 text-sm leading-7 text-zinc-400 sm:text-base">{subtitle}</p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat, index) => (
          <article
            key={stat.label}
            className="rounded-3xl border border-white/[0.08] bg-white/[0.04] p-6 shadow-[0_20px_70px_-55px_rgba(203,195,227,0.35)] transition duration-300 hover:-translate-y-0.5 hover:border-arcane-purple/25 md:p-8"
            style={{
              opacity: visible ? 1 : 0,
              transform: visible ? 'translateY(0)' : 'translateY(12px)',
              transitionDelay: `${index * 90}ms`,
            }}
          >
            <div className="mb-5 h-px w-12 bg-arcane-purple/45" />
            <p className="text-sm font-medium text-zinc-300">{stat.label}</p>
            <p className="mt-4 text-4xl font-semibold tracking-tight text-white sm:text-5xl md:text-6xl">
              <CountUpNumber
                value={stat.value}
                prefix={stat.prefix}
                suffix={stat.suffix}
                start={visible}
                delay={index * 120}
              />
            </p>
            {stat.description && (
              <p className="mt-4 text-sm leading-6 text-zinc-500">{stat.description}</p>
            )}
          </article>
        ))}
      </div>
    </section>
  )
}
