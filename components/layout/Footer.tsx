import Link from 'next/link'
import { Facebook, Instagram, Phone } from 'lucide-react'
import type { SiteSettings } from '@/types/database'
import { formatFullAddress } from '@/lib/site/address'
import { Logo } from './Logo'

interface Props {
  settings: SiteSettings
}

export function Footer({ settings }: Props) {
  return (
    <footer className="border-t border-sand-dark/60 bg-cream-dark text-ink">
      <div className="section-container py-14 md:py-16">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <div className="[&_span]:text-ink [&_span:last-child]:text-ink-muted">
              <Logo />
            </div>
            <div className="mt-6 flex gap-3">
              {settings.facebook_url && (
                <a
                  href={settings.facebook_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook"
                  className="rounded-full p-2 text-ink-muted transition-colors hover:bg-white/60 hover:text-ink"
                >
                  <Facebook className="h-5 w-5" aria-hidden="true" />
                </a>
              )}
              {settings.instagram_url && (
                <a
                  href={settings.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram"
                  className="rounded-full p-2 text-ink-muted transition-colors hover:bg-white/60 hover:text-ink"
                >
                  <Instagram className="h-5 w-5" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
              Contact
            </h3>
            <address className="space-y-2 text-sm not-italic">
              {settings.phone && (
                <p>
                  <a
                    href={`tel:${settings.phone.replace(/\s/g, '')}`}
                    className="inline-flex items-center gap-2 transition-colors hover:text-ink"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    {settings.phone}
                  </a>
                </p>
              )}
              {(settings.address || settings.suburb) && (
                <p className="text-ink-muted">{formatFullAddress(settings)}</p>
              )}
            </address>
          </div>

          <div>
            <h3 className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-ink-muted">
              Explore
            </h3>
            <ul className="space-y-2 text-sm" role="list">
              {[
                { href: '/about', label: 'About us' },
                { href: '/services', label: 'Treatments' },
                { href: '/specials', label: 'Specials' },
                { href: '/book', label: 'Book consultation' },
              ].map(link => (
                <li key={link.href}>
                  <Link href={link.href} className="text-ink-muted transition-colors hover:text-ink">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-sand-dark pt-8 text-center text-xs text-ink-muted">
          <p>
            © {new Date().getFullYear()}{' '}
            {settings.business_name ?? 'Naturally Beautiful Skin Rejuvenation'}
          </p>
        </div>
      </div>
    </footer>
  )
}
