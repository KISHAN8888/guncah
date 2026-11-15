import type {Metadata} from 'next'
import {getSiteSettings} from '@/lib/queries'

export const metadata: Metadata = {title: 'Disclaimer'}

export default async function DisclaimerPage() {
  const s = await getSiteSettings()
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-12">
      <h1 className="text-3xl font-bold text-navy">Disclaimer</h1>
      <p>
        The information on this website is for general awareness only. It is not medical advice and does not replace a
        consultation with a qualified doctor.
      </p>
      <p>Appointment requests sent through this website are requests only, not confirmed bookings.</p>
      <p>
        In an emergency, do not use this website. Call our emergency number{' '}
        <a className="text-primary underline" href={`tel:+91${s.emergencyPhone}`}>{s.emergencyPhone}</a> immediately.
      </p>
      <p className="text-sm text-muted">[PLACEHOLDER] Standard wording. Have the hospital review before launch.</p>
    </div>
  )
}
