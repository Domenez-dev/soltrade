import { src, srcSet } from '../content/images.js'

/**
 * Responsive photo with a fixed aspect ratio (no layout shift).
 * `ratio` is width / height; `sizes` follows the <img sizes> syntax.
 */
export function Picture({ image, ratio, sizes, widths = [480, 768, 1080, 1440], priority = false, eager = false, className = '' }) {
  const largest = widths[widths.length - 1]
  return (
    <img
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
