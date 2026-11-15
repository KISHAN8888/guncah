'use client'

import {useState} from 'react'
import {telHref} from '@/lib/format'

type Props = {
  departments: string[]
  doctors: string[]
  phone: string
  emergencyPhone: string
}

type Status = 'idle' | 'sending' | 'success' | 'error'

const field = 'mt-1 min-h-12 w-full rounded-xl border border-line bg-white px-4 text-ink'
const today = () => new Date().toISOString().slice(0, 10)

export function AppointmentForm({departments, doctors, phone, emergencyPhone}: Props) {
  const [status, setStatus] = useState<Status>('idle')
  const [phoneError, setPhoneError] = useState('')

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form))

    if (data.botcheck) return
    if (!/^[6-9]\d{9}$/.test(String(data.phone).trim())) {
      setPhoneError('Enter a valid 10-digit mobile number.')
      return
    }
    setPhoneError('')
    setStatus('sending')

    try {
      const res = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {'Content-Type': 'application/json', Accept: 'application/json'},
        body: JSON.stringify({
          ...data,
          access_key: process.env.NEXT_PUBLIC_WEB3FORMS_KEY,
          subject: 'New appointment request from website',
          from_name: 'Website appointment form',
        }),
      })
      const json = await res.json()
      if (!res.ok || !json.success) throw new Error('failed')
      form.reset()
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  if (status === 'success') {
    return (
      <div role="status" className="rounded-3xl bg-white p-8 text-ink">
        <h3 className="text-2xl font-extrabold text-navy">Request received</h3>
        <p className="mt-2">
          Thank you. We will call you to confirm. This is a request, not a confirmed booking.
        </p>
        <button type="button" onClick={() => setStatus('idle')} className="mt-5 min-h-12 rounded-full bg-navy px-6 font-semibold text-white">
          Send another request
        </button>
      </div>
    )
  }

  return (
    <form onSubmit={onSubmit} className="rounded-3xl bg-white p-6 text-ink md:p-8" noValidate>
      <h3 className="text-2xl font-extrabold text-navy">Request an appointment</h3>
      <p className="mt-1 text-sm text-muted">
        This is a request, not a confirmed booking. For emergencies, call{' '}
        <a href={telHref(emergencyPhone)} className="font-bold text-primary underline">
          {emergencyPhone}
        </a>{' '}
        immediately.
      </p>

      {/* Honeypot: hidden from people, filled in by bots. */}
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" />

      <div className="mt-5 grid gap-4 md:grid-cols-2">
        <label className="block font-semibold">
          Your name
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block font-semibold">
          Mobile number
          <input
            name="phone"
            required
            inputMode="numeric"
            maxLength={10}
            autoComplete="tel-national"
            aria-invalid={!!phoneError}
            aria-describedby="phone-error"
            className={field}
          />
          <span id="phone-error" className="block text-sm font-medium text-primary">
            {phoneError}
          </span>
        </label>
        <label className="block font-semibold">
          Preferred department
          <select name="department" required defaultValue="" className={field}>
            <option value="" disabled>
              Select
            </option>
            {departments.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
        <label className="block font-semibold">
          Preferred doctor (optional)
          <select name="doctor" defaultValue="" className={field}>
            <option value="">No preference</option>
            {doctors.map((d) => (
              <option key={d}>{d}</option>
            ))}
          </select>
        </label>
        <label className="block font-semibold md:col-span-2">
          Preferred date
          <input name="date" type="date" required min={today()} className={field} />
        </label>
        <label className="block font-semibold md:col-span-2">
          Message (optional)
          <textarea name="message" rows={3} className={`${field} py-3`} />
        </label>
      </div>

      {status === 'error' && (
        <p role="alert" className="mt-4 rounded-xl bg-tint p-4 font-medium text-primary-dark">
          We could not send your request. Please call us on{' '}
          <a href={telHref(phone)} className="font-bold underline">
            {phone}
          </a>{' '}
          instead.
        </p>
      )}

      <button
        type="submit"
        disabled={status === 'sending'}
        className="mt-6 min-h-12 w-full rounded-full bg-primary px-6 font-semibold text-white hover:bg-primary-dark disabled:opacity-60"
      >
        {status === 'sending' ? 'Sending...' : 'Send request'}
      </button>
    </form>
  )
}
