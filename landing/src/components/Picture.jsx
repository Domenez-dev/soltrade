import { src, srcSet } from '../content/images.js'
import { Photo } from './Photo.jsx'

// `ratio` is width / height.
export function Picture({ image, ratio, sizes, widths = [480, 768, 1080, 1440], priority = false, eager = false, className = '' }) {
  const largest = widths[widths.length - 1]
  return (
    <Photo
      className={`picture ${className}`}
      src={src(image.id, largest, Math.round(largest / ratio))}
      srcSet={srcSet(image.id, widths, ratio)}
      sizes={sizes}
      width={largest}
      height={Math.round(largest / ratio)}
      alt={image.alt}
      loading={priority || eager ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding={priority ? 'sync' : 'async'}
      style={{ aspectRatio: ratio }}
    />
  )
}
