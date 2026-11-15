import type {SiteSettings} from '@/lib/types'
import {summariseHours, telHref} from '@/lib/format'

export function Footer({settings}: {settings: SiteSettings}) {
  return (
    <footer className="bg-navy text-white/80">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3">
        <div>
          <p className="text-lg font-extrabold text-white">{settings.hospitalName}</p>
          <p className="mt-3 whitespace-pre-line">{settings.address}</p>
        </div>
        <div>
          <p className="font-bold text-white">Contact</p>
          <p className="mt-3">
            Phone: <a className="underline" href={telHref(settings.phone)}>{settings.phone}</a>
          </p>
          <p>
            Emergency: <a className="underline" href={telHref(settings.emergencyPhone)}>{settings.emergencyPhone}</a>
          </p>
          <p>
            Email: <a className="underline" href={`mailto:${settings.email}`}>{settings.email}</a>
          </p>
        </div>
        <div>
          <p className="font-bold text-white">Hours</p>
          <ul className="mt-3 space-y-1">
            {summariseHours(settings.openingHours).map((h) => (
              <li key={h.day}>
                {h.day}: {h.time}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10 px-4 py-5 text-center text-sm">
        <a href="/privacy/" className="underline">Privacy Policy</a>
        {' · '}
        <a href="/disclaimer/" className="underline">Disclaimer</a>
      </div>
    </footer>
  )
}
