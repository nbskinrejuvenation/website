'use client'

import { type ReactNode, useEffect, useState } from 'react'
import Link from 'next/link'
import { Leaf, Sparkles, ShieldCheck, Heart } from 'lucide-react'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { heroStagger, kenBurns } from '@/lib/motion/config'

/** How long each hero photo holds before cross-fading to the next. */
const SLIDE_MS = 6500

interface Props {
  eyebrow?: string
  heading: ReactNode
  subheading?: string
  ctaLabel: string
  ctaHref: string
  secondaryCtaLabel?: string
  secondaryCtaHref?: string
  /** Background video (e.g. /videos/hero.mp4) */
  heroVideoUrl?: string
  /**
   * Two or more clinic photos to cross-fade instead of the video. Supplying
   * these takes precedence over heroVideoUrl, so swapping stock footage for the
   * clinic's own photography needs no code change.
   */
  heroImageUrls?: string[]
  /** Single fallback image: used when motion is reduced, and as the video poster */
  heroImageUrl?: string
  /**
   * Compressed still for the <video poster> attribute. The poster attribute does
   * not go through next/image, so pointing it at a large PNG downloads the whole
   * file before the video paints.
   */
  heroPosterUrl?: string
  heroImageAlt?: string
  /** Full clinic address shown under CTAs */
  locationLine?: string
}

const TRUST_POINTS = [
  { label: 'Personalised Care', Icon: Leaf },
  { label: 'Natural-Looking Results', Icon: Sparkles },
  { label: 'Advanced Technology', Icon: ShieldCheck },
  { label: 'Trusted & Experienced', Icon: Heart },
]

export function HeroSection({
  eyebrow,
  heading,
  subheading,
  ctaLabel,
  ctaHref,
  secondaryCtaLabel,
  secondaryCtaHref,
  heroVideoUrl,
  heroImageUrls,
  heroImageUrl,
  heroPosterUrl,
  heroImageAlt,
  locationLine,
}: Props) {
  const reduceMotion = useReducedMotion()
  const slideshow = heroImageUrls ?? []
  const hasSlideshow = slideshow.length > 1
  const showVideo = Boolean(heroVideoUrl) && !reduceMotion && !hasSlideshow
  const showSlideshow = hasSlideshow && !reduceMotion
  const showImage = Boolean(heroImageUrl) && !showVideo && !showSlideshow

  const [slide, setSlide] = useState(0)
  useEffect(() => {
    if (!showSlideshow) return
    const id = setInterval(() => setSlide(i => (i + 1) % slideshow.length), SLIDE_MS)
    return () => clearInterval(id)
  }, [showSlideshow, slideshow.length])

  return (
    <section className="relative min-h-[88vh] overflow-hidden">
      <div className="absolute inset-0">
        {showVideo ? (
          <>
            <video
              className="absolute inset-0 h-full w-full object-cover object-center"
              autoPlay
              muted
              loop
              playsInline
              preload="metadata"
              poster={heroPosterUrl ?? heroImageUrl}
              aria-hidden="true"
            >
              <source src={heroVideoUrl} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/65 to-cream/10" />
          </>
        ) : showSlideshow ? (
          <>
            {slideshow.map((src, i) => (
              <motion.div
                key={src}
                className="absolute inset-0"
                initial={false}
                animate={{ opacity: i === slide ? 1 : 0, scale: i === slide ? kenBurns.scale : 1 }}
                transition={{
                  opacity: { duration: 1.4, ease: 'easeInOut' },
                  scale: kenBurns.transition,
                }}
              >
                <Image
                  src={src}
                  alt=""
                  fill
                  className="object-cover object-center"
                  // Only the first frame blocks paint; the rest load as they come up.
                  priority={i === 0}
                  sizes="100vw"
                />
              </motion.div>
            ))}
            <div className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/65 to-cream/10" />
          </>
        ) : showImage ? (
          <>
            <motion.div
              className="absolute inset-0"
              initial={reduceMotion ? false : { scale: 1 }}
              animate={reduceMotion ? undefined : { scale: kenBurns.scale }}
              transition={reduceMotion ? undefined : kenBurns.transition}
            >
              <Image
                src={heroImageUrl!}
                alt={heroImageAlt ?? ''}
                fill
                className="object-cover object-center"
                priority
                sizes="100vw"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-r from-cream/95 via-cream/65 to-cream/10" />
          </>
        ) : (
          <div className="hero-placeholder h-full w-full" aria-hidden="true" />
        )}
      </div>

      <div className="section-container relative z-10 flex min-h-[88vh] items-center py-20">
        <motion.div
          className="max-w-xl"
          variants={reduceMotion ? undefined : heroStagger.container}
          initial={reduceMotion ? false : 'hidden'}
          animate={reduceMotion ? undefined : 'visible'}
        >
          {eyebrow && (
            <motion.p className="eyebrow mb-5" variants={reduceMotion ? undefined : heroStagger.item}>
              {eyebrow}
            </motion.p>
          )}
          <motion.h1
            className="font-display text-4xl font-light leading-[1.15] tracking-tight text-ink md:text-5xl lg:text-6xl"
            variants={reduceMotion ? undefined : heroStagger.item}
          >
            {heading}
          </motion.h1>
          {subheading && (
            <motion.p
              className="mt-6 max-w-md text-base leading-relaxed text-ink-muted md:text-lg"
              variants={reduceMotion ? undefined : heroStagger.item}
            >
              {subheading}
            </motion.p>
          )}

          <motion.div
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:items-center"
            variants={reduceMotion ? undefined : heroStagger.item}
          >
            {secondaryCtaLabel && secondaryCtaHref && (
              <Link href={secondaryCtaHref} className="btn-outline order-2">
                {secondaryCtaLabel}
              </Link>
            )}
            <Link
              href={ctaHref}
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-brand-500 order-1 px-8 py-3.5 text-sm font-medium tracking-wide text-white transition-all duration-300 hover:bg-brand-600 hover:shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-400 focus-visible:ring-offset-2"
            >
              {ctaLabel}
            </Link>
          </motion.div>

          <motion.p
            className="mt-6 text-sm text-ink-faint"
            variants={reduceMotion ? undefined : heroStagger.item}
          >
            Free 30-minute consultation · By appointment
            {locationLine && <> · {locationLine}</>}
          </motion.p>

          <motion.ul
            className="mt-6 grid grid-cols-2 gap-3 text-xs text-ink-muted sm:flex sm:flex-wrap"
            variants={reduceMotion ? undefined : heroStagger.item}
            role="list"
          >
            {TRUST_POINTS.map(({ label, Icon }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-5 w-5 shrink-0 text-brand-500" strokeWidth={1.25} aria-hidden="true" />
                <span>{label}</span>
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </div>
    </section>
  )
}
