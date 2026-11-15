import type {Doctor} from '@/lib/types'
import {Img} from './Img'

export function DoctorCard({doctor}: {doctor: Doctor}) {
  return (
    <article className="flex flex-col overflow-hidden rounded-3xl border border-line bg-white shadow-sm sm:flex-row">
      <Img
        image={doctor.photo}
        width={480}
        alt={doctor.photo.alt ?? doctor.name}
        className="aspect-square w-full object-cover sm:w-56"
      />
      <div className="flex flex-1 flex-col justify-center gap-1 p-6">
        <h3 className="text-2xl font-extrabold text-navy">{doctor.name}</h3>
        <p className="text-muted">{doctor.qualifications}</p>
        <p className="mt-1 inline-block self-start rounded-full bg-tint px-3 py-1 text-sm font-semibold text-primary">
          {doctor.specialityLine}
        </p>
        <div className="mt-4 text-sm">
          <p className="font-bold">Consulting days</p>
          {doctor.consultingDays?.length ? (
            <ul>
              {doctor.consultingDays.map((c) => (
                <li key={c.day}>
                  {c.day}: {c.time}
                </li>
              ))}
            </ul>
          ) : (
            <p className="text-muted">Please call to confirm timings.</p>
          )}
        </div>
        {doctor.bio && <p className="mt-3 text-sm">{doctor.bio}</p>}
      </div>
    </article>
  )
}
