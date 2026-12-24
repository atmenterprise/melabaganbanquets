/**
 * Responsive venue photo. `src` is the original JPG in public/img/web; the
 * WebP copies come from `npm run images`. `zoom` enlarges the photo around
 * `position`, to crop out a watermark near an edge.
 */
export default function Photo({ src, alt, sizes = '100vw', priority = false, className, position, zoom }) {
  const base = src.replace(/\.jpg$/, '');

  return (
    <img
      src={`${base}-1600.webp`}
      srcSet={`${base}-800.webp 800w, ${base}-1600.webp 1600w`}
      sizes={sizes}
      alt={alt}
      className={className}
      style={{ objectPosition: position, scale: zoom, transformOrigin: zoom && position }}
      loading={priority ? 'eager' : 'lazy'}
      fetchPriority={priority ? 'high' : 'auto'}
      decoding="async"
    />
  );
}
