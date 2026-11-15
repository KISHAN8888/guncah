import type {Metadata} from 'next'
import {getSiteSettings} from '@/lib/queries'

export const metadata: Metadata = {title: 'Privacy Policy'}

export default async function PrivacyPage() {
  const s = await getSiteSettings()
  return (
    <div className="mx-auto max-w-3xl space-y-4 px-4 py-12">
      <h1 className="text-3xl font-bold text-navy">Privacy Policy</h1>
      <p>
        This website of {s.hospitalName} does not require you to create an account. We collect personal information
        (such as your name, phone number and message) only when you send us an appointment request.
      </p>
      <p>
        We use this information only to contact you about your request. We do not sell or share it with third parties,
        except the service that delivers the form message to our email.
      </p>
      <p>
        This website may use analytics to understand how many people visit it. This data does not identify you
        personally.
      </p>
      <p>
        To ask us to delete information you have sent us, write to <a className="text-primary underline" href={`mailto:${s.email}`}>{s.email}</a>.
      </p>
      <p className="text-sm text-muted">[PLACEHOLDER] Standard wording. Have the hospital review before launch.</p>
    </div>
  )
}
