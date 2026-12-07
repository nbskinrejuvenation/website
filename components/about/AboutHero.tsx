import Image from 'next/image'
import Link from 'next/link'

interface Props {
  imageUrl: string
}

export function AboutHero({ imageUrl }: Props) {
  return (
    <section className="relative overflow-hidden bg-sage-200 pb-16 pt-12 md:pb-20 md:pt-16">

      <div className="section-container relative grid items-center gap-12 md:grid-cols-[1.1fr_1fr] md:gap-16">
        <div className="text-center md:text-left">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs text-sage-800/70">
            <Link href="/" className="hover:text-sage-900">
              Home
            </Link>
            <span className="mx-2" aria-hidden="true">
              ›
            </span>
            <span aria-current="page">About</span>
          </nav>
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.3em] text-sage-700">
            Our story
          </p>
          <h1 className="font-display text-4xl font-light leading-[1.1] text-sage-900 md:text-5xl lg:text-6xl">
            We believe in
            <br />
            natural beauty
          </h1>
          <div className="mx-auto mt-5 h-px w-10 bg-brand-400 md:mx-0" />
          <p className="mx-auto mt-6 max-w-md text-[15px] leading-relaxed text-sage-800 md:mx-0">
            Naturally Beautiful was born from a desire to inspire, encourage and empower women to
            acknowledge and embrace their natural beauty.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center md:justify-start">
            <Link
              href="/book"
              className="rounded bg-sage-600 px-7 py-3 text-xs font-semibold text-white shadow-sm transition hover:bg-sage-700"
            >
              Free Consultation
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center gap-3 rounded border border-brand-600/40 px-6 py-3 text-xs font-medium text-brand-700 transition hover:bg-white/60"
            >
              Explore treatments <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[480px]">
          <div className="relative z-10 aspect-[6/5] overflow-hidden rounded-xl bg-sage-100 shadow-[0_12px_32px_rgba(45,45,35,0.12)] ring-8 ring-sage-50">
            <Image
              src={imageUrl}
              alt="Lilian, founder and head therapist of Naturally Beautiful Skin Rejuvenation"
              fill
              priority
              sizes="480px"
              className="object-cover object-top"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
