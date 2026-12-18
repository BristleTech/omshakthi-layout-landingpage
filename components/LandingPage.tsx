'use client'

import { useEffect, useRef, useState } from 'react'
import EnquiryForm from './EnquiryForm'
import { Icon, type IconName } from './Icon'
import LocationMap from './LocationMap'
import { Brand, Eyebrow, MediaCard, Photo, SectionTitle, heading, iconTile, outline, primary, round, section, textLink, wrap } from './ui'
import { amenities, destinations, gallery, highlights, investment, navLinks, project } from '@/lib/plots-data'

type Modal = 'visit' | 'brochure' | 'gallery' | 'call' | 'whatsapp' | 'directions' | 'social'
type ContactKey = 'call' | 'whatsapp' | 'directions'

const accent = 'font-normal text-terracotta'

export default function LandingPage() {
  const [active, setActive] = useState('home')
  const [menu, setMenu] = useState(false)
  const [modal, setModal] = useState<Modal | null>(null)
  const [photo, setPhoto] = useState(0)
  const [playing, setPlaying] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const menuButton = useRef<HTMLButtonElement>(null)

  const show = (target: Modal) => {
    setMenu(false)
    setModal(target)
  }
  const visit = () => show('visit')
  const movePhoto = (by: number) => setPhoto((i) => (i + by + gallery.length) % gallery.length)

  // Scroll-spy for the active nav link + reveal-on-scroll animation
  useEffect(() => {
    const update = () => {
      let current = 'home'
      const ordered = [...navLinks].sort(([a], [b]) => (document.getElementById(a)?.offsetTop ?? 0) - (document.getElementById(b)?.offsetTop ?? 0))
      for (const [id] of ordered) if ((document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= 144) current = id
      setActive(current)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)

    let observer: IntersectionObserver | undefined
    if (matchMedia('(prefers-reduced-motion: no-preference)').matches) {
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return
            if (entry.boundingClientRect.top > 100) entry.target.animate([{ transform: 'translateY(10px)' }, { transform: 'translateY(0)' }], { duration: 420, easing: 'ease-out' })
            io.unobserve(entry.target)
          }),
        { threshold: 0.12 },
      )
      document.querySelectorAll('[data-reveal]').forEach((el) => io.observe(el))
      observer = io
    }
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
      observer?.disconnect()
    }
  }, [])

  // Sync native <dialog> with modal state and lock body scroll
  useEffect(() => {
    const el = dialog.current
    if (modal && el && !el.open) el.showModal()
    if (!modal && el?.open) el.close()
    if (!modal) return
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = previous
    }
  }, [modal])

  const facts: [IconName, string, string, string][] = [
    ['pin', 'Location', project.address ?? 'Site address to be confirmed', '#location'],
    ['plan', 'Plots', `${project.availablePlots} available of ${project.plotCount}`, '#overview'],
    ['shield', 'Approvals', project.approval ?? 'DTCP / RERA · Verification pending', '#project-disclaimer'],
    ['price', 'Starting price', project.price ?? 'To be confirmed', '#contact'],
  ]
  const stats: [string, string | null][] = [
    ['Total plots', project.plotCount],
    ['Available plots', project.availablePlots],
    ['Plot sizes', project.plotSizes],
    ['Location', 'Chittoor, AP'],
  ]
  const modalTitles: Record<Modal, string> = {
    visit: 'Book a site visit',
    brochure: 'Project brochure',
    gallery: gallery[photo][0],
    call: 'Call the sales team',
    whatsapp: 'Chat on WhatsApp',
    directions: 'Get directions',
    social: `${project.name} social profiles`,
  }
  const messages: Partial<Record<Modal, string>> = {
    brochure: `The official ${project.name} brochure is not linked yet. In the meantime, send us an enquiry and the team can share project details.`,
    call: 'The project phone number has not been verified. This preview does not place calls.',
    whatsapp: 'The project WhatsApp number has not been verified. This preview does not open a chat.',
    directions: 'A verified site address and map pin are needed before directions can be provided.',
    social: 'Official social links have not been confirmed for this preview.',
  }

  const contactHref = (key: ContactKey) => (key === 'call' ? (project.phone ? `tel:${project.phone}` : null) : key === 'whatsapp' ? project.whatsapp : project.directions)
  const contactControl = (key: ContactKey, label: string, icon: IconName, style: string, iconOnly = false) => {
    const href = contactHref(key)
    const contents = (
      <>
        <Icon name={icon} size={19} />
        {!iconOnly && label}
      </>
    )
    return href ? (
      <a key={key} className={style} href={href} aria-label={label}>
        {contents}
      </a>
    ) : (
      <button key={key} className={style} aria-label={label} onClick={() => show(key)}>
        {contents}
      </button>
    )
  }

  return (
    <>
      <a href="#main" className="fixed top-2 left-2 z-50 -translate-y-[150%] rounded-xl bg-white p-3 text-forest focus:translate-y-0">
        Skip to content
      </a>

      {/* ───────── Header ───────── */}
      <header
        className="sticky top-0 z-30 border-b border-line bg-paper/95 backdrop-blur-lg"
        onKeyDown={(e) => {
          if (e.key === 'Escape' && menu) {
            setMenu(false)
            menuButton.current?.focus()
          }
        }}
      >
        <div className={`${wrap} flex min-h-[70px] items-center justify-between gap-4 lg:min-h-[79px]`}>
          <Brand />
          <nav
            id="primary-nav"
            aria-label="Main navigation"
            className={`${menu ? 'grid' : 'hidden'} absolute inset-x-0 top-full grid-cols-2 gap-x-3 border-b border-line bg-paper px-5 py-3 shadow-card min-[1100px]:static min-[1100px]:flex min-[1100px]:items-center min-[1100px]:gap-4 min-[1100px]:border-0 min-[1100px]:bg-transparent min-[1100px]:p-0 min-[1100px]:shadow-none 2xl:gap-6`}
          >
            {navLinks.map(([id, label]) => (
              <a
                href={`#${id}`}
                key={id}
                onClick={() => setMenu(false)}
                aria-current={active === id ? 'location' : undefined}
                className={`relative inline-flex min-h-11 items-center whitespace-nowrap text-sm hover:text-terracotta ${active === id ? 'font-bold text-forest after:absolute after:bottom-1 after:left-0 after:h-0.5 after:w-5 after:rounded-full after:bg-clay' : 'font-medium text-copy'}`}
              >
                {label}
              </a>
            ))}
            <button className={`${primary} col-span-2 mt-2 sm:hidden`} onClick={visit}>
              Book a Site Visit <Icon name="diagonal" size={16} />
            </button>
          </nav>
          <div className="flex items-center gap-2.5">
            <button className={`${primary} whitespace-nowrap max-sm:hidden`} onClick={visit}>
              Book a Site Visit <Icon name="diagonal" size={16} />
            </button>
            <button ref={menuButton} className={`${round} min-[1100px]:hidden`} aria-controls="primary-nav" aria-expanded={menu} aria-label={menu ? 'Close navigation' : 'Open navigation'} onClick={() => setMenu(!menu)}>
              <Icon name={menu ? 'close' : 'menu'} />
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        {/* ───────── Hero ───────── */}
        <section id="home" className="relative isolate overflow-hidden pt-7 pb-5 sm:pt-8 lg:pb-5">
          <div aria-hidden="true" className="pointer-events-none absolute -top-38 -left-55 -z-10 size-[610px] rounded-full bg-[radial-gradient(circle,#f0e5d2,transparent_67%)]" />
          <div className={wrap}>
            <div className="grid items-center gap-7 lg:min-h-[min(550px,68svh)] lg:grid-cols-[1fr_1.24fr] lg:gap-9 xl:gap-12">
              <div className="animate-rise">
                <span className="inline-flex items-center gap-2 rounded-full border border-[#e6d7c4] bg-[#f3ebdf] px-3 py-1.5 text-sm font-semibold tracking-wide text-[#78492f]">
                  <Icon name="pin" size={16} /> Plotted layout · Chittoor, Andhra Pradesh
                </span>
                <h1 className="mt-5 font-display text-[clamp(3rem,5.8vw,5.5rem)] leading-[.99] tracking-[-.068em] text-forest">
                  Own Your Land.
                  <br /> Shape Your <em className={accent}>Future.</em>
                </h1>
                <div className="mt-5 h-0.5 w-12 rounded-full bg-clay lg:mt-6" />
                <p className="mt-4 max-w-112 text-base leading-relaxed text-copy lg:text-lg">
                  <strong className="font-semibold text-ink">{project.fullName}</strong> by {project.developer}: {project.plotCount} residential plots in Chittoor, with {project.availablePlots} still available. {project.tagline}.
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-2.5">
                  <a href="#overview" className={primary}>
                    Explore the Project <Icon name="arrow" size={18} />
                  </a>
                  {project.brochure ? (
                    <a className={outline} href={project.brochure} download>
                      <Icon name="download" size={17} /> Download Brochure
                    </a>
                  ) : (
                    <a className={outline} href={project.brochureRequest} target="_blank" rel="noopener noreferrer">
                      <Icon name="download" size={17} /> Request Brochure
                    </a>
                  )}
                </div>
                <button className={`${textLink} mt-2`} onClick={visit}>
                  <Icon name="calendar" size={17} /> Book a Site Visit <Icon name="diagonal" size={15} />
                </button>
              </div>
              <figure className="relative isolate min-w-0">
                <div className="relative aspect-[1.27] overflow-hidden rounded-[24px] bg-sage shadow-card sm:aspect-[1.49] lg:aspect-auto lg:h-[clamp(410px,40vw,540px)]">
                  <Photo image="site/site-01" eager alt="Drone view of the Om Shakti Nagar layout: internal roads, plots and compound wall beside the highway, with coconut groves behind" className="h-full w-full object-cover object-[50%_55%]" />
                  <div className="absolute bottom-3 left-3 flex items-center gap-2.5 rounded-2xl border border-white/70 bg-paper/94 px-3 py-2 text-forest shadow-card backdrop-blur-md sm:bottom-5 sm:left-5 sm:gap-3 sm:px-4 sm:py-2.5">
                    <span className="grid size-8 place-items-center rounded-full bg-sage sm:size-10">
                      <Icon name="compass" size={20} />
                    </span>
                    <span>
                      <strong className="block font-display text-lg leading-none sm:text-xl">The site, from above</strong>
                      <span className="mt-1 block text-sm text-copy">Actual drone view · Chittoor</span>
                    </span>
                  </div>
                </div>
                <figcaption className="mt-2 text-left text-sm text-copy lg:absolute lg:left-1">Site photograph</figcaption>
              </figure>
            </div>
            <a href="#overview" className={`${textLink} mt-2 gap-3 sm:mt-3`}>
              <span className="grid size-11 place-items-center rounded-full border border-[#d6c9b4] bg-paper">
                <Icon name="down" size={17} />
              </span>{' '}
              Scroll to explore
            </a>
          </div>
        </section>

        {/* ───────── Key facts ───────── */}
        <div className={wrap}>
          <div className="grid grid-cols-2 overflow-hidden rounded-3xl border border-white bg-white/75 shadow-card backdrop-blur-md lg:grid-cols-4">
            {facts.map(([icon, label, value, href], i) => (
              <a
                href={href}
                key={label}
                className={`group flex min-h-[102px] min-w-0 flex-col justify-center gap-2 p-3 transition-colors hover:bg-sage sm:flex-row sm:items-center sm:justify-start sm:gap-3 sm:p-4 ${i % 2 ? 'border-l border-line' : ''} ${i >= 2 ? 'border-t border-line lg:border-t-0' : ''} ${i === 2 ? 'lg:border-l' : ''}`}
              >
                <span className={iconTile}>
                  <Icon name={icon} size={21} />
                </span>
                <span className="min-w-0">
                  <small className="block text-sm font-medium text-copy">{label}</small>
                  <strong className="mt-0.5 block text-sm leading-snug font-semibold text-forest">{value}</strong>
                </span>
              </a>
            ))}
          </div>
        </div>

        {/* ───────── Overview ───────── */}
        <section id="overview" className={`${wrap} ${section}`}>
          <div className="grid items-center gap-7 lg:grid-cols-2 lg:gap-17" data-reveal>
            <Photo image="site/hero" alt="The Om Shakthi Nagar entrance arch on the main road, with a paved road leading into the layout" className="aspect-[1.6] w-full rounded-3xl object-cover shadow-card" />
            <div>
              <SectionTitle label="The overview">
                A piece of land.
                <br />
                <em className={accent}>A place of your own.</em>
              </SectionTitle>
              <p className="mt-5 max-w-xl leading-relaxed text-copy">
                {project.fullName} is a plotted layout in Chittoor, Andhra Pradesh, by {project.developer}. It has {project.plotCount} plots, {project.availablePlots} of them available. Plot sizes and prices are shared on request.
              </p>
              <p className="mt-3 max-w-xl leading-relaxed text-copy">
                {project.developer} develops plotted land across Andhra Pradesh, Telangana, Karnataka and Tamil Nadu, with a focus on clear documentation and legal confidence. Visit the site, or ask the owners about paperwork and clearances directly.
              </p>
              <a href="#contact" className={`${textLink} mt-3`}>
                Enquire about plots <Icon name="arrow" size={17} />
              </a>
            </div>
          </div>
          <dl className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-4 lg:mt-10">
            {stats.map(([label, value]) => (
              <div className="rounded-2xl border border-line bg-white/65 p-4 sm:p-5" key={label}>
                <dt className="text-sm font-semibold text-copy">{label}</dt>
                <dd className="mt-1 font-display text-xl leading-tight text-forest sm:text-2xl">{value ?? 'To be confirmed'}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ───────── Highlights ───────── */}
        <section id="highlights" className={`${section} border-y border-line bg-[#f3ede3]`}>
          <div className={wrap} data-reveal>
            <SectionTitle label="Project highlights" center description="Infrastructure concepts shown for illustration. Final specifications and plot orientation details are pending verification.">
              Planned from the <em className={accent}>ground up.</em>
            </SectionTitle>
            <div className="mt-8 grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {highlights.map(([icon, title, description]) => (
                <article key={title} className="rounded-2xl border border-line bg-white/75 p-3.5 sm:p-5">
                  <span className={iconTile}>
                    <Icon name={icon} size={22} />
                  </span>
                  <h3 className="mt-3 font-display text-lg leading-tight break-words hyphens-auto text-forest min-[360px]:text-xl">{title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-copy">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── Amenities ───────── */}
        <section id="amenities" className={`${wrap} ${section}`} data-reveal>
          <SectionTitle label="Life outdoors" description="Illustrative amenities for everyday recreation, downtime and gathering.">
            More room <em className={accent}>to live.</em>
          </SectionTitle>
          <div className="mt-8 grid auto-rows-[150px] grid-cols-2 gap-2.5 sm:auto-rows-[195px] sm:gap-4 lg:grid-cols-4">
            {amenities.map(([label, image], i) => (
              <div className={i === 0 ? 'col-span-2 row-span-2 lg:col-span-1' : ''} key={label}>
                <MediaCard label={label} image={image} />
              </div>
            ))}
          </div>
        </section>

        {/* ───────── Gallery ───────── */}
        <section id="gallery" className={`${section} border-y border-line bg-[#f3ede3]`}>
          <div className={wrap} data-reveal>
            <SectionTitle label="Gallery" description="Actual photographs of the layout site: the entrance, internal roads and the plots from above.">
              A closer look <em className={accent}>at {project.name}.</em>
            </SectionTitle>
            <div className="mt-8 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
              {gallery.map(([label, image], i) => (
                <div key={label} className="h-42 sm:h-64">
                  <MediaCard
                    image={image}
                    label={label}
                    onClick={() => {
                      setPhoto(i)
                      show('gallery')
                    }}
                  />
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── Video ───────── */}
        <section id="video" className={`${wrap} ${section}`} data-reveal>
          <div className="mb-7 grid items-end gap-4 sm:mb-9 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
            <SectionTitle label="Site video">
              See the layout <em className={accent}>in motion.</em>
            </SectionTitle>
            <p className="max-w-md leading-relaxed text-copy lg:justify-self-end">A video walkthrough of the layout's progress and its road connections. For more, see the developer's YouTube channel.</p>
          </div>
          <div className="relative aspect-video overflow-hidden rounded-3xl bg-pine shadow-card">
            {playing ? (
              <iframe
                className="absolute inset-0 size-full"
                src={`https://www.youtube-nocookie.com/embed/${project.videoId}?autoplay=1&rel=0`}
                title={`${project.fullName} site video`}
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button className="group absolute inset-0 size-full" onClick={() => setPlaying(true)} aria-label={`Play the ${project.fullName} site video`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/site/video-poster.webp" alt="" loading="lazy" className="absolute inset-0 size-full object-cover transition-transform duration-500 group-hover:scale-[1.02]" />
                <span className="absolute inset-0 bg-gradient-to-t from-[#14261bcc] via-transparent to-transparent" />
                <span className="absolute top-1/2 left-1/2 grid size-18 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-paper/95 text-forest shadow-card ring-8 ring-white/25 transition-transform group-hover:scale-105 sm:size-22">
                  <Icon name="play" size={30} className="ml-1 fill-current" />
                </span>
                <span className="absolute bottom-4 left-4 text-left text-white sm:bottom-6 sm:left-6">
                  <strong className="block font-display text-xl sm:text-2xl">Live video presentation</strong>
                  <span className="text-sm text-sand">{project.fullName}</span>
                </span>
              </button>
            )}
          </div>
          <a href={project.youtube} target="_blank" rel="noopener noreferrer" className={`${textLink} mt-3`}>
            <Icon name="youtube" size={18} /> More videos on YouTube <Icon name="diagonal" size={15} />
          </a>
        </section>

        {/* ───────── Location ───────── */}
        <section id="location" className={`${wrap} ${section}`} aria-label="Location and connectivity" data-reveal>
          <div className="mb-7 grid items-end gap-4 sm:mb-9 lg:grid-cols-[1.35fr_1fr] lg:gap-10">
            <SectionTitle label="Location & connectivity">
              Get to know the <em className={accent}>neighbourhood.</em>
            </SectionTitle>
            <p className="max-w-md leading-relaxed text-copy lg:justify-self-end">
              Explore the connections that matter when choosing a plot, from everyday essentials to major transport links. Check the map and destination list for verified details as they become available.
            </p>
          </div>
          <div className="grid gap-4 lg:grid-cols-[1.65fr_1fr] lg:gap-5">
            <figure className="flex min-w-0 flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-card">
              <div className="relative min-h-[285px] flex-1 overflow-hidden bg-[#e6e9da] sm:min-h-[360px]">
                {project.mapEmbed ? (
                  <iframe className="absolute inset-0 size-full" loading="lazy" src={project.mapEmbed} title={`${project.name} location map`} referrerPolicy="no-referrer" />
                ) : (
                  <>
                    <LocationMap />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-2 rounded-full border border-white/80 bg-paper px-3 py-1.5 text-sm font-semibold text-forest shadow-card sm:top-5 sm:left-5">
                      <Icon name="plan" size={16} /> Illustrative map
                    </span>
                    <span className="absolute top-3 right-3 grid size-9 place-items-center rounded-full border border-white/80 bg-paper text-forest sm:top-5 sm:right-5" aria-hidden="true">
                      <Icon name="compass" size={20} />
                    </span>
                    <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-2 text-center" aria-hidden="true">
                      <span className="grid size-13 place-items-center rounded-full border-2 border-white bg-forest text-white shadow-lg ring-8 ring-forest/15 sm:size-15">
                        <Icon name="pin" size={27} />
                      </span>
                      <span className="rounded-full border border-white bg-paper px-4 py-1.5 text-sm font-bold text-forest shadow-card">{project.name}</span>
                    </div>
                  </>
                )}
              </div>
              <figcaption className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line p-4 sm:px-5">
                <div className="flex min-w-0 items-center gap-3">
                  <span className={iconTile}>
                    <Icon name="pin" size={20} />
                  </span>
                  <div>
                    <strong className="block text-sm text-forest">Site address</strong>
                    <span className="block text-sm text-copy">{project.address ?? 'To be confirmed'}</span>
                  </div>
                </div>
                {contactControl('directions', 'Get directions', 'diagonal', outline)}
              </figcaption>
            </figure>
            <aside className="min-w-0 rounded-3xl bg-pine p-5 text-white sm:p-6 lg:p-7">
              <Eyebrow light>Connectivity</Eyebrow>
              <h3 className="mt-2 font-display text-3xl leading-tight tracking-tight sm:text-4xl">Around {project.name}</h3>
              <dl className="mt-5 divide-y divide-white/20 border-y border-white/20">
                {destinations.map(([icon, label, distance]) => (
                  <div key={label} className="flex flex-wrap items-center justify-between gap-x-3 gap-y-1 py-2.5">
                    <dt className="inline-flex items-center gap-3 text-sm font-semibold">
                      <span className="grid size-8 place-items-center rounded-lg bg-white/10 text-sand">
                        <Icon name={icon} size={17} />
                      </span>
                      {label}
                    </dt>
                    <dd className="text-sm text-sand">{distance ?? 'Distance pending'}</dd>
                  </div>
                ))}
              </dl>
              <button className={`${textLink} mt-3 !text-white focus-visible:outline-sand`} onClick={visit}>
                Book a site visit <Icon name="arrow" size={17} />
              </button>
            </aside>
          </div>
        </section>

        {/* ───────── Investment ───────── */}
        <section className={`${section} bg-[#eee5d6]`}>
          <div className={wrap} data-reveal>
            <SectionTitle label="Investment considerations" description="Four topics to review independently before buying a plot. Lender approval and financing are not confirmed for this project.">
              Think beyond <em className={accent}>today.</em>
            </SectionTitle>
            <div className="mt-8 grid grid-cols-2 gap-2.5 sm:gap-4 lg:grid-cols-4">
              {investment.map(([icon, label, description]) => (
                <article key={label} className="rounded-2xl bg-paper p-4 sm:p-5">
                  <span className={iconTile}>
                    <Icon name={icon} size={21} />
                  </span>
                  <h3 className="mt-4 font-display text-lg leading-tight break-words hyphens-auto text-forest min-[360px]:text-xl">{label}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-copy">{description}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ───────── Contact ───────── */}
        <section id="contact" className={`${section} bg-forest text-white`}>
          <div className={`${wrap} grid items-start gap-7 lg:grid-cols-[.8fr_1.2fr] lg:gap-14`} data-reveal>
            <div>
              <Eyebrow light>Get in touch</Eyebrow>
              <h2 className={`${heading} mt-3 !text-white`}>
                Start with <em className="font-normal text-sand">a visit.</em>
              </h2>
              <p className="mt-4 max-w-md leading-relaxed text-[#f4ebda]">Book a site visit to {project.fullName}, or ask the team about plot extents, pricing, paperwork and clearances.</p>
              <div className="mt-4 flex flex-wrap gap-x-5 gap-y-1">
                {contactControl('call', project.phoneLabel, 'phone', `${textLink} !text-white`)}
                {contactControl('whatsapp', 'WhatsApp', 'chat', `${textLink} !text-white`)}
                <a className={`${textLink} !text-white`} href={`mailto:${project.email}`}>
                  <Icon name="mail" size={19} /> {project.email}
                </a>
              </div>
              <div className="mt-5 border-t border-white/20 pt-4 text-sm text-[#f4ebda]">
                <strong className="block text-white">Offices</strong>
                {project.offices.join(' · ')}
                <a className={`${textLink} !text-white`} href={project.officeDirections} target="_blank" rel="noopener noreferrer">
                  Directions to our office <Icon name="diagonal" size={15} />
                </a>
              </div>
            </div>
            <div className="rounded-3xl bg-white p-4 text-ink shadow-card sm:p-7">
              <h3 className="mb-4 font-display text-3xl text-forest">Enquire about {project.fullName}</h3>
              <EnquiryForm />
            </div>
          </div>
        </section>
      </main>

      {/* ───────── Footer ───────── */}
      <footer className="bg-pine pt-10 pb-14 text-white sm:pb-5">
        <div className={wrap}>
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.15fr]">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo.jpg" alt={`${project.developer}: ${project.tagline}`} width={1600} height={1138} loading="lazy" className="h-auto w-56 rounded-2xl bg-[#f7f7f7] p-2" />
              <p className="mt-3 max-w-xs text-sm leading-relaxed text-sand">{project.fullName}, Chittoor. {project.tagline}.</p>
              <div className="mt-3 flex gap-2">
                {(
                  [
                    ['facebook', project.facebook],
                    ['youtube', project.youtube],
                  ] as const
                ).map(([label, url]) =>
                  url ? (
                    <a key={label} href={url} className={round} aria-label={label} target="_blank" rel="noopener noreferrer">
                      <Icon name={label} />
                    </a>
                  ) : (
                    <button key={label} aria-label={`${label} profile availability`} className={round} onClick={() => show('social')}>
                      <Icon name={label} />
                    </button>
                  ),
                )}
              </div>
            </div>
            <div>
              <h2 className="font-display text-xl">Quick links</h2>
              <div className="mt-2 grid grid-cols-2">
                {navLinks.slice(1).map(([id, label]) => (
                  <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center text-sm text-sand hover:underline">
                    {label}
                  </a>
                ))}
              </div>
            </div>
            <div id="project-disclaimer">
              <h2 className="font-display text-xl">Project information</h2>
              <p className="mt-3 text-sm leading-relaxed text-sand">
                RERA number: {project.rera ?? 'To be confirmed'}
                <br />
                DTCP / RERA approvals: {project.approval ?? 'Verification pending'}
              </p>
              <p className="mt-3 text-sm leading-relaxed text-sand">Gallery and video show the actual site. Amenity images, the sample plot plan and the location map are illustrative and do not constitute an offer. Confirm details against official project documents.</p>
            </div>
          </div>
          <p className="mt-7 border-t border-white/25 pt-4 text-sm text-sand">
            © {new Date().getFullYear()} {project.developer}. All rights reserved.
          </p>
        </div>
      </footer>

      {/* ───────── Floating contact buttons ───────── */}
      <div className="fixed right-2.5 bottom-[max(12px,env(safe-area-inset-bottom))] z-20 grid gap-2 sm:right-4">
        {contactControl('whatsapp', 'WhatsApp', 'chat', `${round} !bg-forest !text-white shadow-card hover:!bg-pine`, true)}
        {contactControl('call', 'Call the sales team', 'phone', `${round} shadow-card`, true)}
      </div>

      {/* ───────── Modal dialog ───────── */}
      <dialog
        ref={dialog}
        aria-labelledby="dialog-title"
        className={`m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] overflow-auto rounded-3xl p-4 shadow-xl sm:p-6 ${modal === 'gallery' ? 'max-w-5xl bg-pine text-white' : 'max-w-xl bg-white text-ink'}`}
        onClose={() => setModal(null)}
        onClick={(e) => {
          if (e.target !== e.currentTarget) return
          const r = e.currentTarget.getBoundingClientRect()
          if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) setModal(null)
        }}
        onKeyDown={(e) => {
          if (modal === 'gallery' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
            e.preventDefault()
            movePhoto(e.key === 'ArrowLeft' ? -1 : 1)
          }
        }}
      >
        {modal && (
          <>
            <div className="mb-4 flex items-center justify-between gap-3">
              <h2 id="dialog-title" className="font-display text-[clamp(1.6rem,5vw,2.4rem)] leading-tight tracking-tight">
                {modalTitles[modal]}
              </h2>
              <button className={round} aria-label="Close dialog" onClick={() => setModal(null)}>
                <Icon name="close" />
              </button>
            </div>
            {modal === 'visit' && <EnquiryForm visit />}
            {modal === 'gallery' && (
              <>
                <Photo key={photo} image={gallery[photo][1]} alt={`${gallery[photo][0]}, site photo`} className="max-h-[66dvh] min-h-30 w-full rounded-xl bg-[#122c22] object-contain" />
                <div className="mt-3 flex items-center justify-center gap-3">
                  <button className={round} onClick={() => movePhoto(-1)} aria-label="Previous image">
                    <Icon name="left" />
                  </button>
                  <span aria-live="polite" className="text-sm">
                    {photo + 1} / {gallery.length} · Site photograph
                  </span>
                  <button className={round} onClick={() => movePhoto(1)} aria-label="Next image">
                    <Icon name="arrow" />
                  </button>
                </div>
              </>
            )}
            {messages[modal] && <p className="leading-relaxed text-copy">{messages[modal]}</p>}
            {modal === 'brochure' && (
              <a className={`${primary} mt-4`} href="#contact" onClick={() => setModal(null)}>
                Enquire now <Icon name="arrow" size={17} />
              </a>
            )}
          </>
        )}
      </dialog>
    </>
  )
}
