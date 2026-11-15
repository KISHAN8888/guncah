import {imageUrl} from '@/lib/sanity'
import type {SanityImage} from '@/lib/types'

type Props = {
  image: SanityImage
  width: number
  alt?: string
  className?: string
  priority?: boolean
}

export function Img({image, width, alt, className, priority}: Props) {
  const w = image.width || width
  const h = image.height || width
  const height = Math.round((h / w) * width)
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={imageUrl(image.url, width)}
      width={width}
      height={height}
      alt={alt ?? image.alt ?? ''}
      loading={priority ? 'eager' : 'lazy'}
      className={className}
    />
  )
}
