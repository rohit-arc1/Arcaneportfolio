export function SectionLabel({ n, children, className = '' }: { n: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={`flex items-center gap-3 font-mono text-xs uppercase ${className}`}>
      <span className="border-2 border-current px-1.5 py-0.5 font-bold">{n}</span>
      <span className="h-[2px] w-10 bg-current" />
      <span>{children}</span>
    </div>
  )
}
