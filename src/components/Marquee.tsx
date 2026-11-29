import { Asterisk } from 'lucide-react'

export function Marquee({
  words,
  className = '',
  reverse = false,
}: {
  words: string[]
  className?: string
  reverse?: boolean
}) {
  const row = (
    <div className="flex shrink-0 items-center" aria-hidden="true">
      {words.map((w, i) => (
        <span key={i} className="flex items-center">
          <span className="px-5 font-display text-3xl uppercase tracking-tight sm:text-5xl">{w}</span>
          <Asterisk className="h-7 w-7 shrink-0 sm:h-9 sm:w-9" strokeWidth={3} />
        </span>
      ))}
    </div>
  )
  return (
    <div className={`overflow-hidden border-y-2 border-ink py-3 ${className}`} role="presentation">
      <div className={`flex w-max ${reverse ? 'animate-marquee-rev' : 'animate-marquee'} hover:[animation-play-state:paused]`}>
        {row}
        {row}
        {row}
        {row}
      </div>
      <span className="sr-only">{words.join(', ')}</span>
    </div>
  )
}
