import type {SiteSettings} from '@/lib/types'
import {telHref} from '@/lib/format'
import {CaduceusIcon} from './Icons'

const links = [
  {href: '/#about', label: 'About'},
  {href: '/#departments', label: 'Departments'},
  {href: '/#doctors', label: 'Doctors'},
  {href: '/#gallery', label: 'Gallery'},
  {href: '/#contact', label: 'Contact'},
]

export function Header({settings}: {settings: SiteSettings}) {
  return (
    <>
      <div className="bg-navy text-sm text-white">
        <div className="mx-auto flex max-w-6xl items-center justify-center gap-2 px-4 py-2 text-center">
          <span className="pulse-dot h-2 w-2 shrink-0 rounded-full bg-primary" aria-hidden />
          <span>
            Emergency service available 24 hours:{' '}
            <a href={telHref(settings.emergencyPhone)} className="font-bold underline">
              {settings.emergencyPhone}
            </a>
          </span>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-line bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3">
          <a href="/#top" className="flex items-center gap-3">
            <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-white">
              <CaduceusIcon className="h-8 w-8" />
            </span>
            <span className="text-base font-extrabold leading-tight text-navy">
              Gastro Uro Neuro
              <span className="block text-xs font-semibold uppercase tracking-wider text-primary">Clinic and Hospital</span>
            </span>
          </a>
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-7">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="font-semibold text-ink hover:text-primary">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <a
            href={telHref(settings.phone)}
            className="hidden min-h-12 items-center rounded-full bg-primary px-6 font-semibold text-white hover:bg-primary-dark lg:inline-flex"
          >
            Call {settings.phone}
          </a>
          <details className="relative lg:hidden">
            <summary className="flex min-h-12 cursor-pointer list-none items-center rounded-full border border-line px-5 font-semibold">
              Menu
            </summary>
            <ul className="absolute right-0 mt-2 w-60 rounded-2xl border border-line bg-white p-2 shadow-xl">
              {links.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="block rounded-xl px-4 py-3 font-semibold hover:bg-tint">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </header>
    </>
  )
}
