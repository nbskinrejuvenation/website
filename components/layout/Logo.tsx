import Link from 'next/link'

interface Props {
  businessName?: string
  variant?: 'default' | 'light'
}

export function Logo({ variant = 'default' }: Props) {
  return (
    <Link href="/" aria-label="Naturally Beautiful Skin Rejuvenation — home" className={`inline-flex shrink-0 items-center gap-2 transition-opacity hover:opacity-80 ${variant === 'light' ? 'text-cream' : 'text-ink-muted'}`}>
      <span className="font-sans text-4xl font-light leading-none tracking-[-0.09em]" aria-hidden="true">NB</span>
      <span className="border-l border-current pl-2">
        <span className="block font-sans text-xs font-normal tracking-wide">Naturally Beautiful</span>
        <span className="mt-1 block text-[8px] uppercase tracking-[0.18em]">Skin Rejuvenation</span>
      </span>
    </Link>
  )
}
