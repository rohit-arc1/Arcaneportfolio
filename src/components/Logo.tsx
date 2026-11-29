// Vector redraw of the ARCANE chevron mark, so it stays crisp and recolourable.
export function LogoMark({ className = '', fill = 'currentColor', style }: { className?: string; fill?: string; style?: React.CSSProperties }) {
  return (
    <svg viewBox="0 0 100 100" className={className} style={style} aria-hidden="true">
      <path
        d="M50 6 L88 70 L57 92 L72 72 L50 34 L28 72 L43 92 L12 70 Z"
        fill={fill}
        stroke="#171717"
        strokeWidth="4"
        strokeLinejoin="miter"
      />
    </svg>
  )
}
