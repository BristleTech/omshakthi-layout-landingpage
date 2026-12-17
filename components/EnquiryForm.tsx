'use client'

import { useState, type FormEvent } from 'react'
import { Icon } from './Icon'
import { field, outline, primary } from './ui'
import { formatSize, sizes, type Plot } from '@/lib/plots-data'

export default function EnquiryForm({ visit = false, plot }: { visit?: boolean; plot?: Plot }) {
  const [submitted, setSubmitted] = useState('')

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    // TODO: connect an approved sales endpoint / CRM before collecting leads.
    setSubmitted(String(data.get('name')).trim().split(/\s+/)[0])
  }

  if (submitted)
    return (
      <div role="status" className="rounded-2xl bg-sage p-6 text-forest">
        <Icon name="check" size={25} />
        <h3 className="mt-2 font-display text-3xl">Thank you, {submitted}.</h3>
        <p className="my-3">{visit ? 'Your details passed validation. No visit was booked.' : 'Your details passed validation. No enquiry was sent or saved.'}</p>
        <button className={outline} onClick={() => setSubmitted('')}>
          Start again
        </button>
      </div>
    )

  return (
    <form className="grid gap-4 min-[520px]:grid-cols-2" onSubmit={submit}>
      <label className="grid gap-1.5 text-sm font-semibold">
        Name
        <input className={field} name="name" autoComplete="name" placeholder="Your full name" pattern=".*\S.*" required />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        Phone
        <input className={field} name="phone" type="tel" autoComplete="tel" placeholder="Your mobile number" pattern="\+?[0-9](?:[ .\-]?[0-9]){6,14}" title="Enter 7–15 digits. Spaces, periods and hyphens are accepted." required />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        Email
        <input className={field} name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
      </label>
      <label className="grid gap-1.5 text-sm font-semibold">
        Preferred plot size
        <select className={field} name="size" defaultValue={plot ? String(plot.size) : ''} required>
          <option value="" disabled>
            Select plot size
          </option>
          {sizes.map((s) => (
            <option key={s} value={s}>
              {formatSize(s)}
            </option>
          ))}
          <option value="unsure">Not sure yet</option>
        </select>
      </label>
      <label className="col-span-full grid gap-1.5 text-sm font-semibold">
        Message
        <textarea className={`${field} resize-y`} name="message" rows={3} placeholder={visit ? 'Tell us when you would like to visit' : 'What would you like to know?'} defaultValue={plot ? `I’d like to know more about sample plot ${plot.id}.` : ''} />
      </label>
      <div className="col-span-full flex flex-wrap items-center gap-3">
        <button className={primary} type="submit">
          {visit ? 'Preview visit request' : 'Submit enquiry'} <Icon name="arrow" size={17} />
        </button>
        <span className="text-sm text-copy">Preview only. Nothing is sent or saved.</span>
      </div>
    </form>
  )
}
