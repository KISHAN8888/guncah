'use client'

import {useRef, useState} from 'react'
import type {GalleryItem} from '@/lib/types'
import {imageUrl} from '@/lib/sanity'
import {Img} from './Img'

export function GalleryGrid({items}: {items: GalleryItem[]}) {
  const categories = ['All', ...Array.from(new Set(items.map((i) => i.category)))]
  const [cat, setCat] = useState('All')
  const [open, setOpen] = useState<GalleryItem | null>(null)
  const dialog = useRef<HTMLDialogElement>(null)
  const shown = cat === 'All' ? items : items.filter((i) => i.category === cat)

  const show = (item: GalleryItem) => {
    setOpen(item)
    dialog.current?.showModal()
  }

  return (
    <>
      <div className="mb-8 flex flex-wrap justify-center gap-2" role="group" aria-label="Filter by category">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setCat(c)}
            aria-pressed={cat === c}
            className={`min-h-11 rounded-full border px-5 font-semibold transition ${
              cat === c ? 'border-primary bg-primary text-white' : 'border-line bg-white hover:border-primary'
            }`}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="columns-2 gap-4 md:columns-3 lg:columns-4">
        {shown.map((i) => (
          <button
            key={i._id}
            type="button"
            onClick={() => show(i)}
            className="group mb-4 block w-full overflow-hidden rounded-2xl border border-line bg-white text-left shadow-sm"
          >
            <Img image={i.image} width={480} alt={i.caption} className="h-auto w-full transition group-hover:scale-105" />
          </button>
        ))}
      </div>
      <dialog
        ref={dialog}
        onClose={() => setOpen(null)}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto max-h-[92vh] max-w-[92vw] rounded-2xl bg-white p-0 backdrop:bg-black/70"
      >
        {open && (
          <figure>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={imageUrl(open.image.url, 1200)} alt={open.caption} className="max-h-[80vh] w-auto max-w-full" />
            <figcaption className="flex items-center justify-between gap-4 p-4">
              <span>{open.caption}</span>
              <button
                type="button"
                onClick={() => dialog.current?.close()}
                className="min-h-11 rounded-full bg-navy px-5 font-semibold text-white"
              >
                Close
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  )
}
