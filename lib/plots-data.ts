import type { IconName } from '@/components/Icon'

// Project data from https://shrigurukeshavprojects.com/projects/om-shakti-nagar-layout.
// Nulls are not published on the developer's page yet. Fill them in once verified.
const whatsappNumber = '918122544644'
const waText = (text: string) => `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(text)}`

export const project = {
  name: 'Om Shakti Nagar',
  fullName: 'Om Shakti Nagar Layout',
  developer: 'Shri Gurukeshav Projects',
  tagline: 'A Foundation for Generations',
  address: 'Chittoor, Andhra Pradesh' as string | null,
  price: 'On request' as string | null,
  plotSizes: 'On request' as string | null,
  approval: null as string | null,
  rera: null as string | null,
  acres: null as string | null,
  plotCount: '90' as string | null,
  availablePlots: '17' as string | null,
  openSpace: null as string | null,
  roadWidth: null as string | null,
  mapEmbed: null as string | null,
  directions: null as string | null,
  officeDirections: 'https://www.google.com/maps/place/SHRI+GURUKESHAV+PROJECTS/@13.0605263,77.7685161,17z/data=!3m1!4b1!4m6!3m5!1s0x3bae0fedc0eff17b:0xc98f5c61d4a3e669!8m2!3d13.0605211!4d77.771091!16s%2Fg%2F11p2x84crk',
  offices: ['Chittoor, Andhra Pradesh', 'Hoskote, Karnataka'],
  brochure: null as string | null,
  brochureRequest: waText('Hello Shri Gurukeshav Projects, I would like to request the brochure for the layout project: Om Shakti Nagar Layout.'),
  phone: '+918122544644' as string | null,
  phoneLabel: '+91 81225 44644',
  email: 'sales@shrigurukeshavprojects.com',
  whatsapp: waText('Hello, I would like to schedule a site visit or request details for: Om Shakti Nagar Layout.') as string | null,
  facebook: 'https://www.facebook.com/profile.php?id=61563115366463' as string | null,
  instagram: null as string | null,
  youtube: 'https://www.youtube.com/@JMCREALESTATECHITTOOR',
  website: 'https://shrigurukeshavprojects.com/projects/om-shakti-nagar-layout',
  videoId: 'LFM39GVySG8',
}

export const sizes = [1200, 1500, 2400] as const
export const facings = ['East', 'North', 'West', 'South'] as const
export const statuses = ['Available', 'Booked', 'Sold'] as const

export type Plot = {
  id: number
  size: number
  facing: (typeof facings)[number]
  status: (typeof statuses)[number]
  price: string | null
  roadWidth: string | null
  // Position and footprint on the 720×430 illustrative site plan
  x: number
  y: number
  w: number
  h: number
}

export const formatSize = (size: number) => `${size.toLocaleString('en-IN')} sq.ft.`

// Illustrative site-plan geometry: two blocks of back-to-back rows on either side
// of a central boulevard. Plot width on the plan reflects its size.
const rowY = [74, 115, 180, 221]
const plotH = 38
const plotW: Record<number, number> = { 1200: 60, 1500: 72, 2400: 93 }
const rowSizes = [
  [2400, 1200, 1200, 1500],
  [1500, 1200, 1200, 2400],
  [1200, 2400, 1500, 1200],
  [1200, 1500, 2400, 1200],
]
const gap = 3

export const plots: Plot[] = rowY.flatMap((y, row) => {
  const left = rowSizes[row]
  const right = [...rowSizes[(row + 2) % 4]].reverse()
  const place = (list: number[], startX: number) => {
    let x = startX
    return list.map((size) => {
      const cell = { size, x, w: plotW[size] }
      x += plotW[size] + gap
      return cell
    })
  }
  const cells = [...place(left, 40), ...place(right, 386)]
  return cells.map((cell, col) => {
    const i = row * 8 + col
    // Plots beside the boulevard face it; others face their row's road.
    const facing: Plot['facing'] = col === 3 ? 'East' : col === 4 ? 'West' : row % 2 === 0 ? 'North' : 'South'
    return {
      id: 101 + i,
      x: cell.x,
      y,
      w: cell.w,
      h: plotH,
      size: cell.size,
      facing,
      status: [1, 7, 12, 20, 25, 28].includes(i) ? 'Sold' : [4, 10, 17, 22, 30].includes(i) ? 'Booked' : 'Available',
      price: null,
      roadWidth: null,
    }
  })
})

export const highlights: [IconName, string, string][] = [
  ['road', 'Black-top roads', 'Paved internal avenues'],
  ['water', 'Underground drainage', 'Integrated drainage network'],
  ['light', 'Street lighting', 'Well-lit community streets'],
  ['leaf', 'Avenue plantation', 'Tree-lined avenues'],
  ['bolt', 'Water & electricity', 'Utility connections'],
  ['gate', 'Gated entry', 'Defined community entrance'],
  ['compass', 'Vastu-oriented plots', 'Explore different plot facings'],
]

export const amenities: [string, string][] = [
  ['Community park', 'park'],
  ['Kids’ play area', 'playground'],
  ['Jogging track', 'avenue'],
  ['Clubhouse', 'clubhouse'],
  ['Multipurpose lawn', 'park'],
  ['Meditation pavilion', 'meditation'],
  ['CCTV security', 'entry'],
]

// Actual site photographs from the developer's project page
export const gallery: [string, string][] = [
  ['Layout from above', 'site/site-01'],
  ['Om Shakthi Nagar entrance arch', 'site/hero'],
  ['Plot grid and internal roads', 'site/site-03'],
  ['Layout and surroundings', 'site/master-layout'],
]

export const destinations: [IconName, string, string | null][] = [
  ['road', 'Highway', null],
  ['plane', 'Airport', null],
  ['book', 'Schools', null],
  ['plus', 'Hospitals', null],
  ['building', 'IT parks', null],
]

export const investment: [IconName, string, string][] = [
  ['trend', 'Appreciation potential', 'Consider local infrastructure and demand. Future returns are not guaranteed.'],
  ['shield', 'Title due diligence', 'Review title history, encumbrances and approvals before committing.'],
  ['building', 'Bank loan eligibility', 'Confirm lender approval and eligibility with your bank.'],
  ['calendar', 'EMI options', 'Ask about payment schedules, financing terms and any associated fees.'],
]

export const navLinks: [string, string][] = [
  ['home', 'Home'],
  ['overview', 'Overview'],
  ['highlights', 'Highlights'],
  ['amenities', 'Amenities'],
  ['gallery', 'Gallery'],
  ['video', 'Video'],
  ['location', 'Location'],
  ['contact', 'Contact'],
]
