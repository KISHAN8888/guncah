import type {SiteSettings} from '@/lib/types'
import {telHref, waHref} from '@/lib/format'
import {ChatIcon, PhoneIcon} from './Icons'

export function StickyBar({settings}: {settings: SiteSettings}) {
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-line bg-white p-2 md:hidden">
      <a
        href={telHref(settings.phone)}
        className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-primary font-semibold text-white"
      >
        <PhoneIcon className="h-5 w-5" /> Call
      </a>
      <a
        href={waHref(settings.whatsapp)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 items-center justify-center gap-2 rounded-full bg-whatsapp font-semibold text-white"
      >
        <ChatIcon className="h-5 w-5" /> WhatsApp
      </a>
    </div>
  )
}
