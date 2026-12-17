'use client'

import { useState, type ReactNode } from 'react'
import { Icon } from './Icon'
import { project } from '@/lib/plots-data'

// Shared Tailwind class recipes
export const wrap = 'mx-auto w-[calc(100%-2.5rem)] max-w-[1280px] sm:w-[calc(100%-4rem)] xl:w-[calc(100%-7rem)]'
export const section = 'py-16 sm:py-20 lg:py-24'
const button = 'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-4 py-2.5 text-center text-sm font-semibold leading-tight transition-colors sm:px-5'
export const primary = `${button} bg-forest text-white hover:bg-pine`
export const outline = `${button} border border-[#b8b6a4] bg-white/40 text-forest hover:bg-sage`
export const round = 'grid size-11 shrink-0 place-items-center rounded-full border border-line bg-white text-forest transition-colors hover:bg-sage'
export const textLink = 'inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-forest hover:underline hover:underline-offset-4'
export const heading = 'font-display text-[clamp(2.45rem,5vw,4.25rem)] leading-[1.02] tracking-[-0.052em] text-forest'
export const iconTile = 'grid size-11 shrink-0 place-items-center rounded-2xl bg-[#f5e8dc] text-terracotta'
export const field = 'min-h-12 w-full rounded-xl border border-line bg-[#fdfbf8] px-3 py-2 text-base font-normal text-ink placeholder:text-copy'

export function Brand({ light = false }: { light?: boolean }) {
  return (
    <a href="#home" className={`inline-flex min-h-12 shrink-0 items-center gap-2.5 ${light ? 'text-white' : 'text-forest'}`} aria-label={`${project.fullName} by ${project.developer}, home`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/brand/logo.png" alt={`${project.developer} logo`} width={800} height={569} className={`h-[60px] w-auto lg:h-[70px] ${light ? 'rounded-xl bg-[#f7f7f7] p-1' : ''}`} />
    </a>
  )
}

export function Photo({ image, alt, className = '', eager = false }: { image: string; alt: string; className?: string; eager?: boolean }) {
  const [failed, setFailed] = useState(false)
  if (failed)
    return (
      <div role="img" aria-label={alt} className={`grid place-content-center place-items-center gap-2 bg-sage text-sm text-forest ${className}`}>
        <Icon name="leaf" size={26} />
        Image unavailable
      </div>
    )
  // 'site/…' images are real photos with -small (800w) and full (1600w) variants.
  const site = image.startsWith('site/')
  const base = site ? `/${image}` : `/plots/${image}`
  const srcSet = site ? `${base}-small.webp 800w, ${base}.webp 1600w` : image === 'aerial' ? '/plots/aerial-small.webp 720w, /plots/aerial.webp 1280w' : undefined
  return (
    // Plain <img> keeps the srcSet/object-fit behaviour of the design exactly.
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`${base}.webp`}
      alt={alt}
      className={className}
      srcSet={srcSet}
      sizes={srcSet ? (eager ? '(min-width: 1024px) 58vw, 100vw' : '(min-width: 640px) 50vw, 100vw') : undefined}
      loading={eager ? 'eager' : 'lazy'}
      fetchPriority={eager ? 'high' : undefined}
      decoding={eager ? 'auto' : 'async'}
      onError={() => setFailed(true)}
    />
  )
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return (
    <div className={`inline-flex items-center gap-2.5 text-sm font-bold tracking-[.13em] uppercase ${light ? 'text-[#fae2c5]' : 'text-terracotta'}`}>
      <span className="h-px w-6 bg-current" />
      {children}
    </div>
  )
}

export function SectionTitle({ label, children, description, center = false }: { label: string; children: ReactNode; description?: string; center?: boolean }) {
  return (
    <div className={`max-w-[700px] ${center ? 'mx-auto text-center' : ''}`}>
      <Eyebrow>{label}</Eyebrow>
      <h2 className={`${heading} mt-3`}>{children}</h2>
      {description && <p className={`mt-4 max-w-[600px] leading-relaxed text-copy ${center ? 'mx-auto' : ''}`}>{description}</p>}
    </div>
  )
}

export function MediaCard({ image, label, onClick }: { image: string; label: string; onClick?: () => void }) {
  const body = (
    <>
      <Photo image={image} alt={image.startsWith('site/') ? `${label}, site photo` : `Illustrative ${label.toLowerCase()}`} className="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
      <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-1 bg-gradient-to-t from-[#14261bed] to-transparent p-3 pt-10 text-left text-sm font-semibold text-white sm:p-4 sm:pt-12">
        {label}
        {onClick && <Icon name="expand" size={17} />}
      </span>
    </>
  )
  const style = 'group relative block h-full min-h-[150px] w-full overflow-hidden rounded-2xl bg-sage'
  return onClick ? (
    <button className={style} aria-label={`Open ${label}`} onClick={onClick}>
      {body}
    </button>
  ) : (
    <article className={style}>{body}</article>
  )
}
