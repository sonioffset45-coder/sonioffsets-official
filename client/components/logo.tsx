import { cn } from '@/lib/utils'

export function Logo({ className }: { className?: string }) {
  return (
    <a
      href="/"
      className={cn('group inline-flex items-center gap-3', className)}
      aria-label="Soni Offsets home"
    >
      <span className="relative inline-flex size-11 items-center justify-center">
        <svg viewBox="0 0 48 48" className="size-11" aria-hidden="true">
          <defs>
            <linearGradient id="sologo" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="oklch(0.62 0.2 18)" />
              <stop offset="100%" stopColor="oklch(0.46 0.19 10)" />
            </linearGradient>
          </defs>
          <path
            d="M24 2.5 42.6 13v22L24 45.5 5.4 35V13z"
            fill="url(#sologo)"
            className="transition-transform duration-500 group-hover:rotate-[30deg]"
            style={{ transformOrigin: 'center' }}
          />
        </svg>
        <span className="pointer-events-none absolute font-serif text-base font-semibold tracking-tight text-white">
          SO
        </span>
      </span>
      <span className="flex flex-col leading-none">
        <span className="font-serif text-[15px] font-semibold tracking-[0.18em] text-brand uppercase">
          Soni Offsets
        </span>
        <span className="mt-1 text-[11px] font-medium tracking-wide text-muted-foreground">
          Multicolor offset printing work
        </span>
      </span>
    </a>
  )
}
