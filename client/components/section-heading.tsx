import { cn } from '@/lib/utils'

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'left',
  tone = 'default',
  className,
}: {
  eyebrow: string
  title: React.ReactNode
  description?: string
  align?: 'left' | 'center'
  tone?: 'default' | 'inverted'
  className?: string
}) {
  return (
    <div
      className={cn(
        'max-w-2xl',
        align === 'center' && 'mx-auto text-center',
        className,
      )}
    >
      <span
        className={cn(
          'inline-flex items-center gap-2 text-[11px] font-semibold tracking-[0.22em] uppercase',
          tone === 'inverted' ? 'text-brand-soft' : 'text-brand',
        )}
      >
        <span
          className={cn(
            'h-px w-6',
            tone === 'inverted' ? 'bg-brand-soft/60' : 'bg-brand/50',
          )}
        />
        {eyebrow}
      </span>
      <h2
        className={cn(
          'mt-4 font-serif text-3xl leading-[1.05] font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem]',
          tone === 'inverted' ? 'text-white' : 'text-foreground',
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            'mt-4 text-base leading-relaxed sm:text-lg',
            tone === 'inverted' ? 'text-white/70' : 'text-muted-foreground',
          )}
        >
          {description}
        </p>
      )}
    </div>
  )
}
