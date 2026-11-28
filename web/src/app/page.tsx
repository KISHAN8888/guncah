import {CallButton, EmergencyButton, WhatsAppButton} from '@/components/Buttons'
import Image from 'next/image'
import type {Metadata} from 'next'
import {imageUrl} from '@/lib/sanity'
import {siteUrl} from '@/lib/site'
import {AppointmentForm} from '@/components/AppointmentForm'
import {DoctorCard} from '@/components/DoctorCard'
import {GalleryGrid} from '@/components/GalleryGrid'
import {BoltIcon, CheckIcon, ClockIcon, DropIcon, PinIcon, PlusIcon, PulseIcon, ShieldIcon} from '@/components/Icons'
import {Img} from '@/components/Img'
import {SectionHeading} from '@/components/SectionHeading'
import {summariseHours} from '@/lib/format'
import {getAboutPage, getDepartments, getDoctors, getGallery, getHomePage, getSiteSettings} from '@/lib/queries'

const deptIcon: Record<string, typeof PulseIcon> = {
  gastroenterology: PlusIcon,
  urology: DropIcon,
  neurology: BoltIcon,
}

export async function generateMetadata(): Promise<Metadata> {
  const home = await getHomePage()
  const img = home.seo?.shareImage ?? home.heroImage
  return {
    ...(home.seo?.metaTitle && {title: {absolute: home.seo.metaTitle}}),
    ...(home.seo?.metaDescription && {description: home.seo.metaDescription}),
    openGraph: {images: [{url: imageUrl(img.url, 1200), width: 1200, height: 630}]},
  }
}

export default async function Home() {
  const [home, about, settings, departments, doctors, gallery] = await Promise.all([
    getHomePage(),
    getAboutPage(),
    getSiteSettings(),
    getDepartments(),
    getDoctors(),
    getGallery(),
  ])

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Hospital',
      name: settings.hospitalName,
      telephone: `+91${settings.phone}`,
      ...(siteUrl && {url: siteUrl}),
      address: {'@type': 'PostalAddress', streetAddress: settings.address, addressLocality: 'Deoria', addressCountry: 'IN'},
      medicalSpecialty: departments.map((d) => d.name),
      openingHours: 'Mo-Su 08:00-22:00',
    },
    ...doctors.map((d) => ({
      '@context': 'https://schema.org',
      '@type': 'Physician',
      name: d.name,
      description: `${d.qualifications}. ${d.specialityLine}`,
      ...(d.department && {medicalSpecialty: d.department.name}),
    })),
  ]

  const stats = [
    {icon: PulseIcon, big: '24 hours', small: 'Emergency service'},
    {icon: ShieldIcon, big: '3 specialities', small: 'Gastro, Uro and Neuro'},
    {icon: PlusIcon, big: '24 hours', small: 'Operation facility'},
    {icon: PinIcon, big: 'Deoria', small: 'Block Road, Kathinaiya'},
  ]

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{__html: JSON.stringify(jsonLd).replace(/</g, '\\u003c')}}
      />
      <section id="top" className="relative overflow-hidden bg-navy text-white">
        <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary/30 blur-3xl" aria-hidden />
        <div className="pointer-events-none absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-navy-soft blur-3xl" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 pb-24 pt-12 md:grid-cols-2 md:pb-32 md:pt-20">
          <div>
            <p className="inline-block rounded-full bg-white/10 px-4 py-1 text-sm font-semibold tracking-wide">
              Deoria · Emergency service 24 hours
            </p>
            <h1 className="mt-5 text-4xl font-extrabold leading-tight md:text-5xl">{home.heroHeading}</h1>
            <p className="mt-5 text-lg text-white/80">{home.heroSubheading}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <EmergencyButton settings={settings} />
              <CallButton settings={settings} />
              <WhatsAppButton settings={settings} />
            </div>
          </div>
          <div className="relative">
            <Image
              src="/clinic-building.png"
              width={768}
              height={943}
              alt="Gastro Uro Neuro Clinic and Hospital building"
              priority
              className="h-auto w-full rounded-3xl border-4 border-white/20 shadow-2xl"
            />
            <div className="absolute -bottom-5 left-4 flex items-center gap-3 rounded-2xl bg-white px-5 py-3 text-navy shadow-xl">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary text-white">
                <PulseIcon className="h-5 w-5" />
              </span>
              <span className="text-sm font-bold leading-tight">
                Serious patients
                <span className="block font-medium text-muted">admitted 24 hours</span>
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="relative z-10 mx-auto -mt-12 max-w-6xl px-4">
        <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
          {stats.map((s) => (
            <li key={s.small} className="rounded-2xl bg-white p-4 shadow-lg ring-1 ring-line md:p-5">
              <s.icon className="h-7 w-7 text-primary" />
              <p className="mt-2 text-lg font-extrabold text-navy">{s.big}</p>
              <p className="text-sm text-muted">{s.small}</p>
            </li>
          ))}
        </ul>
      </section>

      <section id="about" className="mx-auto max-w-6xl px-4 py-20">
        <div className="grid items-center gap-10 md:grid-cols-2">
          {about.image && <Img image={about.image} width={800} className="h-auto w-full rounded-3xl shadow-lg" />}
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-primary">About us</p>
            <h2 className="mt-2 text-3xl font-extrabold text-navy md:text-4xl">Care for liver, kidney and brain</h2>
            <p className="mt-4 whitespace-pre-line text-lg">{about.background}</p>
            {about.vision && <p className="mt-3 whitespace-pre-line">{about.vision}</p>}
            {about.teamOverview && <p className="mt-3 whitespace-pre-line">{about.teamOverview}</p>}
          </div>
        </div>
      </section>

      <section id="departments" className="bg-tint py-20">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            eyebrow="Departments"
            title="Our specialities"
            intro="Examination, treatment and operations under one roof."
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {departments.map((d) => {
              const Icon = deptIcon[d.slug] ?? PulseIcon
              return (
                <article key={d.slug} className="flex flex-col rounded-3xl border-t-4 border-primary bg-white p-7 shadow-md">
                  <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-tint text-primary">
                    <Icon className="h-7 w-7" />
                  </span>
                  <h3 className="mt-4 text-2xl font-extrabold text-navy">{d.name}</h3>
                  <p className="mt-2 text-muted">{d.intro}</p>
                  {d.conditions?.length ? (
                    <>
                      <p className="mt-5 text-sm font-bold uppercase tracking-wide text-navy">Conditions treated</p>
                      <ul className="mt-2 flex flex-wrap gap-2">
                        {d.conditions.map((c) => (
                          <li key={c} className="rounded-full bg-tint px-3 py-1 text-sm font-medium">
                            {c}
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                  {d.procedures?.length ? (
                    <>
                      <p className="mt-5 text-sm font-bold uppercase tracking-wide text-navy">Procedures</p>
                      <ul className="mt-2 space-y-1.5">
                        {d.procedures.map((p) => (
                          <li key={p} className="flex gap-2">
                            <CheckIcon className="mt-1 h-4 w-4 shrink-0 text-primary" />
                            {p}
                          </li>
                        ))}
                      </ul>
                    </>
                  ) : null}
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {home.keyFacilities?.length ? (
        <section className="mx-auto max-w-6xl px-4 py-20">
          <SectionHeading eyebrow="Facilities" title="What you can expect" />
          <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {home.keyFacilities.map((f) => (
              <li key={f} className="flex items-start gap-3 rounded-2xl border border-line bg-white p-5 shadow-sm">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary text-white">
                  <CheckIcon className="h-4 w-4" />
                </span>
                <span className="font-medium">{f}</span>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section id="doctors" className="bg-tint py-20">
        <div className="mx-auto max-w-5xl px-4">
          <SectionHeading eyebrow="Our doctors" title="Meet the specialist" />
          <div className="grid gap-6 md:grid-cols-1">
            {doctors.map((d) => (
              <DoctorCard key={d._id} doctor={d} />
            ))}
          </div>
        </div>
      </section>

      {gallery.length ? (
        <section id="gallery" className="mx-auto max-w-6xl px-4 py-20">
          <SectionHeading eyebrow="Gallery" title="Our clinic and health awareness" />
          <GalleryGrid items={gallery} />
        </section>
      ) : null}

      <section id="contact" className="bg-navy py-20 text-white">
        <div className="mx-auto max-w-6xl px-4">
          <SectionHeading
            light
            eyebrow="Contact and appointment"
            title="Talk to us now"
            intro="Fill the form or call us to book a visit. For emergencies, call the emergency number straight away."
          />
          <div className="grid gap-8 lg:grid-cols-2">
            <AppointmentForm
              departments={departments.map((d) => d.name)}
              doctors={doctors.map((d) => d.name)}
              phone={settings.phone}
              emergencyPhone={settings.emergencyPhone}
            />
            <div className="space-y-5">
              <div className="flex flex-wrap gap-3">
                <EmergencyButton settings={settings} />
                <CallButton settings={settings} />
                <WhatsAppButton settings={settings} />
              </div>
              <div className="flex gap-4 rounded-2xl bg-white/10 p-5">
                <PinIcon className="mt-1 h-6 w-6 shrink-0 text-primary" />
                <div>
                  <p className="font-bold">Address</p>
                  <p className="whitespace-pre-line text-white/80">{settings.address}</p>
                </div>
              </div>
              <div className="flex gap-4 rounded-2xl bg-white/10 p-5">
                <ClockIcon className="mt-1 h-6 w-6 shrink-0 text-primary" />
                <div>
                  <p className="font-bold">Hours</p>
                  <ul className="text-white/80">
                    {summariseHours(settings.openingHours).map((h) => (
                      <li key={h.day}>
                        {h.day}: {h.time}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <p className="text-sm text-white/70">
                Email: <a className="underline" href={`mailto:${settings.email}`}>{settings.email}</a>
              </p>
              {settings.mapEmbedUrl && (
                <iframe
                  src={settings.mapEmbedUrl}
                  title="Map showing the clinic location"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="h-72 w-full rounded-3xl border-0"
                />
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
