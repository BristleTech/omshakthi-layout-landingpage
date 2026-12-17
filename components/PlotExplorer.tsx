'use client'

import { useState } from 'react'
import { Icon } from './Icon'
import { facings, formatSize, plots, sizes, statuses, type Plot } from '@/lib/plots-data'

const statusStyle: Record<Plot['status'], string> = {
  Available: 'border-[#9eb49b] bg-[#dce9d6] text-[#20432c]',
  Booked: 'border-[#c7a967] bg-[#f5e4b8] text-[#5e4017]',
  Sold: 'border-[#c89585] bg-[#efd6ce] text-[#6b3729]',
}
const field = 'min-h-11 w-full rounded-xl border border-line bg-white px-3 text-sm font-medium text-ink'

// Tree positions: perimeter, boulevard edges and inside the green zones
const trees: [number, number, number][] = [
  ...[86, 136, 196, 246, 306, 356].flatMap((y): [number, number, number][] => [[29, y, 5], [691, y, 5]]),
  ...[92, 134, 198, 240].flatMap((y): [number, number, number][] => [[338, y, 3.2], [382, y, 3.2]]),
  [58, 302, 6], [70, 378, 6], [318, 304, 6], [318, 376, 6], [176, 380, 5], [260, 300, 5],
  [404, 304, 6], [404, 376, 6], [444, 340, 5],
]
const roadPath = 'M30 60H690M30 166H690M30 272H690M360 46V402'

function SiteDrawing() {
  return (
    <svg className="absolute inset-0 size-full" viewBox="0 0 720 430" aria-hidden="true">
      <rect width="720" height="430" fill="#eeeee1" />
      <rect x="18" y="42" width="684" height="360" rx="22" fill="#e1e8d5" stroke="#9bab90" strokeDasharray="5 4" />

      {/* Roads: three cross streets and a wider central boulevard */}
      <path d={roadPath} stroke="#fcf8ef" strokeWidth="20" fill="none" />
      <rect x="342" y="46" width="36" height="356" fill="#fcf8ef" />
      <path d="M30 60H342M378 60H690M30 166H342M378 166H690M30 272H334M386 272H690" stroke="#b5ac9b" strokeWidth="1" strokeDasharray="5 5" fill="none" />
      {[[74, 78], [180, 66], [300, 84]].map(([y, h]) => (
        <rect key={y} x="356" y={y} width="8" height={h} rx="4" fill="#b9c99f" />
      ))}
      <circle cx="360" cy="272" r="27" fill="#fcf8ef" stroke="#d9d1bf" />
      <circle cx="360" cy="272" r="14" fill="#c4d4a7" stroke="#aabf90" />
      <circle cx="360" cy="272" r="6" fill="#a9c9c0" />

      {/* Central park with jogging loop and pond */}
      <rect x="40" y="290" width="294" height="100" rx="14" fill="#c4d4a7" stroke="#aabf90" />
      <rect x="54" y="300" width="266" height="80" rx="36" fill="none" stroke="#efe9d5" strokeWidth="4" />
      <ellipse cx="118" cy="340" rx="34" ry="17" fill="#a9c9c0" />
      <circle cx="262" cy="340" r="9" fill="#efe9d5" stroke="#d5c9a9" strokeWidth="2" />

      {/* Clubhouse, pool and play area */}
      <rect x="386" y="290" width="294" height="100" rx="14" fill="#d9e3cb" stroke="#aabf90" />
      <rect x="462" y="298" width="124" height="48" rx="8" fill="#d5c9a9" stroke="#c2b593" />
      <rect x="474" y="354" width="72" height="26" rx="6" fill="#a9c9c0" stroke="#93b8ad" />
      <rect x="598" y="298" width="74" height="84" rx="10" fill="#c1cfa4" stroke="#aabf90" />
      <circle cx="635" cy="360" r="9" fill="none" stroke="#efe9d5" strokeWidth="3" />

      {/* Entry gate */}
      <rect x="334" y="396" width="8" height="12" rx="1.5" fill="#8f5f44" />
      <rect x="378" y="396" width="8" height="12" rx="1.5" fill="#8f5f44" />
      <rect x="342" y="399" width="36" height="5" fill="#b78061" />

      {trees.map(([x, y, r], i) => (
        <g key={i}>
          <circle cx={x + 1.5} cy={y + 1.5} r={r} fill="#b2b99c" />
          <circle cx={x} cy={y} r={r} fill={i % 3 ? '#8ea67b' : '#78966f'} />
        </g>
      ))}

      <g fill="#354d3a" fontFamily="Inter, sans-serif" textAnchor="middle" fontWeight="600" fontSize="13">
        <text x="200" y="345">Central park</text>
        <text x="524" y="327">Clubhouse</text>
        <text x="360" y="422">Entry gate</text>
      </g>
      <g fill="#4d6150" fontFamily="Inter, sans-serif" textAnchor="middle" fontWeight="500" fontSize="10">
        <text x="510" y="371">Pool</text>
        <text x="635" y="326">Play area</text>
      </g>
      <g fill="#354d3a">
        <text x="681" y="22" fontSize="13" textAnchor="middle" fontFamily="Inter, sans-serif">N</text>
        <path d="m681 26-6 13 6-4 6 4z" />
      </g>
    </svg>
  )
}

export default function PlotExplorer({ onEnquire }: { onEnquire: (plot: Plot) => void }) {
  const [size, setSize] = useState('')
  const [facing, setFacing] = useState('')
  const [chosen, setChosen] = useState(plots[0].id)
  const [hover, setHover] = useState<number | null>(null)

  const matches = plots.filter((plot) => (!size || String(plot.size) === size) && (!facing || plot.facing === facing))
  const selected = matches.find((plot) => plot.id === chosen) ?? matches[0]
  const tooltip = matches.find((plot) => plot.id === hover)

  const updateFilter = (key: 'size' | 'facing', value: string) => {
    setHover(null)
    if (key === 'size') setSize(value)
    else setFacing(value)
  }

  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-card">
      <div className="flex flex-wrap items-end gap-3 border-b border-line p-4 sm:px-6">
        <label className="grid flex-1 gap-1.5 text-sm font-semibold sm:max-w-45">
          Plot size
          <select className={field} value={size} onChange={(e) => updateFilter('size', e.target.value)}>
            <option value="">All sizes</option>
            {sizes.map((s) => (
              <option key={s} value={s}>
                {formatSize(s)}
              </option>
            ))}
          </select>
        </label>
        <label className="grid flex-1 gap-1.5 text-sm font-semibold sm:max-w-45">
          Facing
          <select className={field} value={facing} onChange={(e) => updateFilter('facing', e.target.value)}>
            <option value="">All facings</option>
            {facings.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
        <button
          className="min-h-11 rounded-full px-3 text-sm font-semibold text-forest underline decoration-forest/35 underline-offset-4 hover:bg-sage"
          onClick={() => {
            setSize('')
            setFacing('')
            setHover(null)
            setChosen(plots[0].id)
          }}
        >
          Reset filters
        </button>
        <p aria-live="polite" className="w-full text-sm text-copy sm:ml-auto sm:w-auto sm:self-center">
          {matches.length} of {plots.length} sample plots
        </p>
      </div>

      <div className="grid xl:grid-cols-[minmax(0,1fr)_320px]">
        <div className="min-w-0 p-3 sm:p-5">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2 px-1 text-sm text-copy">
            <span className="font-semibold text-forest">Illustrative site plan · Not to scale</span>
            <span className="xl:hidden">Scroll plan sideways if needed</span>
          </div>
          <div tabIndex={0} role="region" aria-label="Scrollable site plan" className="overflow-x-auto rounded-2xl border border-line bg-[#eeeee1]">
            <div className="relative aspect-[720/430] min-w-[704px]">
              <SiteDrawing />
              {plots.map((plot) => {
                const enabled = matches.includes(plot)
                const isSelected = selected?.id === plot.id
                return (
                  <button
                    key={plot.id}
                    type="button"
                    disabled={!enabled}
                    aria-pressed={isSelected}
                    aria-label={`Plot ${plot.id}, ${formatSize(plot.size)}, ${plot.facing}, sample ${plot.status}, price ${plot.price ?? 'to be confirmed'}`}
                    className={`absolute grid place-items-center rounded-md border text-sm font-semibold transition-colors ${enabled ? `${statusStyle[plot.status]} hover:border-forest hover:bg-white focus-visible:z-10` : 'border-[#d0d2c2] bg-[#e5e7dc] text-[#5b6458]'} ${isSelected ? 'z-[1] outline-2 -outline-offset-2 outline-forest' : ''}`}
                    style={{ left: `${(plot.x / 720) * 100}%`, top: `${(plot.y / 430) * 100}%`, width: `${(plot.w / 720) * 100}%`, height: `${(plot.h / 430) * 100}%` }}
                    onMouseEnter={() => enabled && setHover(plot.id)}
                    onMouseLeave={() => setHover(null)}
                    onFocus={() => setHover(plot.id)}
                    onBlur={() => setHover(null)}
                    onKeyDown={(e) => {
                      if (e.key === 'Escape') setHover(null)
                    }}
                    onClick={() => setChosen(plot.id)}
                  >
                    {plot.id}
                  </button>
                )
              })}
              {tooltip && (
                <div
                  aria-hidden="true"
                  role="tooltip"
                  className="pointer-events-none absolute z-20 w-49 rounded-xl bg-pine px-3 py-2.5 text-sm leading-relaxed text-white shadow-lg"
                  style={{
                    left: `${(Math.min(tooltip.x, 510) / 720) * 100}%`,
                    top: `${((tooltip.y < 100 ? tooltip.y + tooltip.h + 4 : tooltip.y) / 430) * 100}%`,
                    transform: tooltip.y < 100 ? undefined : 'translateY(calc(-100% - 5px))',
                  }}
                >
                  <strong>Plot {tooltip.id}</strong> · {tooltip.status}
                  <br />
                  {formatSize(tooltip.size)} · {tooltip.facing}
                  <br />
                  Price: {tooltip.price ?? 'To be confirmed'}
                </div>
              )}
            </div>
          </div>
          <div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 px-1 text-sm text-copy" aria-label="Sample plot status legend">
            {statuses.map((status) => (
              <span key={status} className="inline-flex items-center gap-2">
                <span className={`size-3.5 rounded-sm border ${statusStyle[status]}`} />
                {status}
              </span>
            ))}
          </div>
        </div>

        <aside className="min-w-0 border-t border-line bg-paper p-5 sm:p-6 xl:border-t-0 xl:border-l">
          <label className="mb-5 grid gap-2 text-sm font-semibold text-forest">
            Select plot by number
            <select
              className={field}
              value={selected?.id ?? ''}
              disabled={!selected}
              onChange={(e) => {
                setHover(null)
                setChosen(Number(e.target.value))
              }}
            >
              {!selected && <option value="">No matching plots</option>}
              {matches.map((plot) => (
                <option key={plot.id} value={plot.id}>
                  Plot {plot.id} · {plot.status}
                </option>
              ))}
            </select>
          </label>
          {selected ? (
            <>
              <div aria-live="polite">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-4xl tracking-tight text-forest">Plot {selected.id}</h3>
                  <span className={`rounded-full border px-2.5 py-1 text-sm font-semibold ${statusStyle[selected.status]}`}>{selected.status}</span>
                </div>
                <dl className="my-4">
                  {[
                    ['Plot size', formatSize(selected.size)],
                    ['Facing', selected.facing],
                    ['Road width', selected.roadWidth ?? 'To be confirmed'],
                    ['Price', selected.price ?? 'To be confirmed'],
                  ].map(([label, value]) => (
                    <div className="flex justify-between gap-3 border-b border-line py-2.5 text-sm" key={label}>
                      <dt className="text-copy">{label}</dt>
                      <dd className="text-right font-semibold">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <button onClick={() => onEnquire(selected)} className="flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-forest px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-pine">
                Enquire about this plot <Icon name="arrow" size={17} />
              </button>
              <p className="mt-3 text-sm leading-relaxed text-copy">Sample inventory only. Status, facing and size are illustrative.</p>
            </>
          ) : (
            <p role="status" className="text-sm text-copy">
              No plots match both filters. Try a different size or facing.
            </p>
          )}
        </aside>
      </div>
    </div>
  )
}
