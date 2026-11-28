import {Plus_Jakarta_Sans} from 'next/font/google'
import Script from 'next/script'
import type {Metadata} from 'next'
import {Footer} from '@/components/Footer'
import {Header} from '@/components/Header'
import {StickyBar} from '@/components/StickyBar'
import {getSiteSettings} from '@/lib/queries'
import {allowIndexing, siteUrl} from '@/lib/site'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({subsets: ['latin'], variable: '--font-jakarta', display: 'swap'})
const gaId = process.env.NEXT_PUBLIC_GA_ID

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  alternates: {canonical: './'},
  title: {default: 'Gastro Uro Neuro Clinic and Hospital, Deoria', template: '%s | Gastro Uro Neuro Clinic, Deoria'},
  description: 'Gastroenterology, urology and neurology care with 24-hour emergency service in Deoria.',
  robots: allowIndexing ? {index: true, follow: true} : {index: false, follow: false},
}

export default async function RootLayout({children}: {children: React.ReactNode}) {
  const settings = await getSiteSettings()
  return (
    <html lang="en" className={jakarta.variable} data-scroll-behavior="smooth">
      <body className="font-sans leading-relaxed text-ink">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-white focus:p-3">
          Skip to content
        </a>
        <Header settings={settings} />
        <main id="main" className="pb-20 md:pb-0">
          {children}
        </main>
        <Footer settings={settings} />
        <StickyBar settings={settings} />
        {gaId && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`} strategy="afterInteractive" />
            <Script id="ga" strategy="afterInteractive">
              {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}gtag('js',new Date());gtag('config','${gaId}');`}
            </Script>
          </>
        )}
      </body>
    </html>
  )
}
