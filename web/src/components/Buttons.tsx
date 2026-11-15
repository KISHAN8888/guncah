import type {SiteSettings} from '@/lib/types'
import {telHref, waHref} from '@/lib/format'
import {ChatIcon, PhoneIcon} from './Icons'

const base =
  'inline-flex min-h-12 items-center justify-center gap-2 rounded-full px-6 py-3 font-semibold shadow-sm transition hover:-translate-y-0.5 hover:shadow-md'

type Tone = {tone?: 'onDark' | 'onLight'; className?: string}

export function EmergencyButton({settings, className = ''}: {settings: SiteSettings} & Tone) {
  return (
    <a href={telHref(settings.emergencyPhone)} className={`${base} bg-primary text-white hover:bg-primary-dark ${className}`}>
      <span className="pulse-dot h-2.5 w-2.5 rounded-full bg-white" aria-hidden />
      Emergency: {settings.emergencyPhone}
    </a>
  )
}

export function CallButton({settings, tone = 'onDark', className = ''}: {settings: SiteSettings} & Tone) {
  const color = tone === 'onDark' ? 'bg-white text-navy' : 'bg-navy text-white'
  return (
    <a href={telHref(settings.phone)} className={`${base} ${color} ${className}`}>
      <PhoneIcon className="h-5 w-5" />
      Call {settings.phone}
    </a>
  )
}

export function WhatsAppButton({settings, className = ''}: {settings: SiteSettings} & Tone) {
  return (
    <a
      href={waHref(settings.whatsapp)}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} bg-whatsapp text-white ${className}`}
    >
      <ChatIcon className="h-5 w-5" />
      WhatsApp
    </a>
  )
}
