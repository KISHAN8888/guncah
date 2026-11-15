export function SectionHeading({eyebrow, title, intro, light}: {eyebrow: string; title: string; intro?: string; light?: boolean}) {
  return (
    <div className="mx-auto mb-10 max-w-2xl text-center">
      <p className="text-sm font-bold uppercase tracking-widest text-primary">{eyebrow}</p>
      <h2 className={`mt-2 text-3xl font-extrabold md:text-4xl ${light ? 'text-white' : 'text-navy'}`}>{title}</h2>
      {intro && <p className={`mt-3 text-lg ${light ? 'text-white/75' : 'text-muted'}`}>{intro}</p>}
    </div>
  )
}
