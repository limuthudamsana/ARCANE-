export default function ShinyText({
  text,
  speed = 4,
  color = '#A1A1AA',
  shineColor = '#CBC3E3',
  spread = 110,
  direction = 'left',
  delay = 0,
  pauseOnHover = false,
  yoyo = false,
  className = '',
}) {
  const angle = direction === 'left' ? '90deg' : '270deg'

  return (
    <span
      className={`arcane-shiny-text inline-block ${pauseOnHover ? 'hover:[animation-play-state:paused]' : ''} ${className}`}
      style={{
        '--shine-color': color,
        '--shine-highlight': shineColor,
        '--shine-spread': `${spread}%`,
        '--shine-speed': `${speed}s`,
        '--shine-delay': `${delay}s`,
        '--shine-direction': angle,
        animationDirection: yoyo ? 'alternate' : 'normal',
      }}
    >
      {text}
    </span>
  )
}
