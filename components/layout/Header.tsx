import Link from 'next/link'
import type { SiteSettings, TreatmentCard } from '@/types/database'
import { Logo } from './Logo'
import { MobileMenu } from './MobileMenu'
import { NavDropdown } from './NavDropdown'
interface Props {
  settings: SiteSettings
  servicesByCategory: Record<string, TreatmentCard[]>
}

export function Header({ settings, servicesByCategory }: Props) {
  const faceServices = servicesByCategory['face'] ?? []
  const bodyServices = servicesByCategory['body'] ?? []
  const laserServices = servicesByCategory['laser'] ?? []

  return (
    <header className="sticky top-0 z-40 border-b border-sand-dark bg-[#E8DCD0] text-[#51443B] shadow-[0_2px_20px_-4px_rgba(42,38,36,0.08)]">
      <nav
        className="section-container flex h-[4.5rem] items-center justify-between gap-4"
        aria-label="Main navigation"
      >
        <Logo variant="default" />

        <ul className="hidden items-center gap-0.5 md:flex" role="list">
          <li><Link href="/about" className="rounded-sm px-3 py-2 text-sm font-medium text-[#51443B] transition-colors hover:text-brand-700">About</Link></li>
          <li>
            {faceServices.length > 0 ? (
              <NavDropdown label="Face" services={faceServices} variant="default" />
            ) : (
              <Link href="/services#face" className="rounded-sm px-3 py-2 text-sm font-medium text-[#51443B] transition-colors hover:text-brand-700">Face</Link>
            )}
          </li>
          <li>
            {bodyServices.length > 0 ? (
              <NavDropdown label="Body" services={bodyServices} variant="default" />
            ) : (
              <Link href="/services#body" className="rounded-sm px-3 py-2 text-sm font-medium text-[#51443B] transition-colors hover:text-brand-700">Body</Link>
            )}
          </li>
          <li>
            {laserServices.length > 0 ? (
              <NavDropdown label="Laser" services={laserServices} variant="default" />
            ) : (
              <Link href="/services#laser" className="rounded-sm px-3 py-2 text-sm font-medium text-[#51443B] transition-colors hover:text-brand-700">Laser</Link>
            )}
          </li>
          <li><Link href="/specials" className="rounded-sm px-3 py-2 text-sm font-medium text-[#51443B] transition-colors hover:text-brand-700">Specials</Link></li>
          <li><Link href="/contact" className="rounded-sm px-3 py-2 text-sm font-medium text-[#51443B] transition-colors hover:text-brand-700">Contact</Link></li>
        </ul>

        <MobileMenu settings={settings} faceServices={faceServices} bodyServices={bodyServices} laserServices={laserServices} />
      </nav>
    </header>
  )
}
