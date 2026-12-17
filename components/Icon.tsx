const icons = {
  arrow: 'M3 12h17m-6-6 6 6-6 6',
  left: 'M21 12H4m6 6-6-6 6-6',
  up: 'M12 21V4m-6 6 6-6 6 6',
  down: 'M12 3v17m-6-6 6 6 6-6',
  diagonal: 'M6 18 18 6M7 6h11v11',
  download: 'M12 3v12m-4-4 4 4 4-4M4 16v4h16v-4',
  pin: 'M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0ZM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z',
  building: 'M3 21h18M5 21V8l7-4v17m0-12h7v12M8 10v1m0 3v1m0 3v1m8-7v1m0 3v1',
  leaf: 'M20 4c-3 .5-7 0-11 3C5 10 5 15 8 18s9 1 11-4c1-3 1-7 1-10ZM4 21 15 10',
  menu: 'M3 6h18M3 12h18M3 18h18',
  close: 'm5 5 14 14M19 5 5 19',
  phone: 'M7 3H4a1 1 0 0 0-1 1c0 9 8 17 17 17a1 1 0 0 0 1-1v-3a1 1 0 0 0-.8-1l-4-1-2 2a15 15 0 0 1-7-7l2-2-1-4A1 1 0 0 0 7 3Z',
  chat: 'M20 4a10 10 0 0 0-15 13l-1 4 4-1A10 10 0 0 0 20 4ZM9 7l-1 1c-1 3 4 8 7 7l1-1-3-2-1 1-2-2 1-1Z',
  calendar: 'M4 6h16v15H4zM4 11h16M8 3v5m8-5v5m-6 8 1 1 3-3',
  plan: 'M3 4h18v16H3zM3 12h7m0-8v11m5-3h6m-6 0v8',
  key: 'M14 11a4 4 0 1 0-6-5 4 4 0 0 0 3 6l-7 7 2 2 3-3 2 1 2-2-1-2 3-3',
  users: 'M16 11a3 3 0 1 0 0-6m5 14v-2c0-2-1-4-4-4m-8-1a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM3 21v-3c0-2 2-4 6-4s6 2 6 4v3Z',
  user: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM4 21c0-4 3-7 8-7s8 3 8 7',
  spark: 'M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2Z',
  plus: 'M3 12h18M12 3v18',
  minus: 'M4 12h16',
  expand: 'M9 4H4v5m11-5h5v5M4 15v5h5m11-5v5h-5',
  check: 'm4 12 5 5L20 6',
  book: 'M12 6C9 3 6 3 3 4v15c3-1 6-1 9 1 3-2 6-2 9-1V4c-3-1-6-1-9 2Zm0 0v14',
  bag: 'M5 8h14l2 13H3L5 8Zm4 2V6a3 3 0 0 1 6 0v4',
  train: 'M7 18h10a2 2 0 0 0 2-2V6a3 3 0 0 0-3-3H8a3 3 0 0 0-3 3v10a2 2 0 0 0 2 2Zm-2-6h14m-9 6-3 3m7-3 3 3M8 15h1m6 0h1',
  facebook: 'M14 21v-8h3l.5-3H14V8c0-1 .4-2 2-2h2V3h-3c-3 0-5 2-5 5v2H7v3h3v8',
  instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm5 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm5-9h.1',
  road: 'M8 3 4 21m12-18 4 18M12 3v3m0 4v4m0 4v3',
  water: 'M12 3c-3 4-6 7-6 11a6 6 0 0 0 12 0c0-4-3-7-6-11Zm-3 12c0 1 .7 2 2 2.5',
  light: 'M6 21h11m-6 0V7a4 4 0 0 1 4-4h1l3 4h-7m5 3v2m4-3 1 1',
  bolt: 'M13 2 4 14h7l-1 8 10-12h-8z',
  gate: 'M3 21V7h4v14m10 0V7h4v14M7 10h10M7 20h10m-7-10v10m4-10v10M3 7l2-4 2 4m10 0 2-4 2 4',
  compass: 'M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Zm4-14-2 6-6 2 2-6z',
  shield: 'M12 22s7-3 8-9V5l-8-3-8 3v8c1 6 8 9 8 9Zm-3-10 2 2 4-4',
  trend: 'M3 19h18M4 15l5-5 4 3 7-8m-5 0h5v5',
  price: 'M6 4h12M6 8h12M8 4c9 0 9 9 0 9H6l9 7',
  plane: 'M2 15l20-12-5 18-4-7-11 1Zm11-1 9-11',
  play: 'M8 5v14l11-7z',
  mail: 'M3 5h18v14H3zm0 1 9 7 9-7',
  youtube: 'M3 8c0-2 1-3 3-3h12c2 0 3 1 3 3v8c0 2-1 3-3 3H6c-2 0-3-1-3-3Zm7 1v6l5-3z',
}

export type IconName = keyof typeof icons

export function Icon({ name, size = 19, className }: { name: IconName; size?: number; className?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d={icons[name]} />
    </svg>
  )
}
