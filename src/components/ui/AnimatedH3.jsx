export default function AnimatedH3({ text, className = '', delay = 0, stagger = 0.035 }) {
  return (
    <h3
      aria-label={text}
      className={`text-3xl font-semibold leading-[1.05] tracking-tight text-zinc-100 transition-colors duration-300 sm:text-4xl md:text-5xl lg:text-6xl ${className}`}
    >
      <span aria-hidden="true">
        {Array.from(text).map((character, index) => (
          <span
            key={`${character}-${index}`}
            className="arcane-letter inline-block opacity-0"
            style={{
              animation: 'arcane-letter-rise 900ms cubic-bezier(0.16, 1, 0.3, 1) forwards',
              animationDelay: `${delay + index * stagger}s`,
              willChange: 'opacity, transform, filter',
            }}
          >
            {character === ' ' ? '\u00A0' : character}
          </span>
        ))}
      </span>
    </h3>
  )
}
