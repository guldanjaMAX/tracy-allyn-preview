export function reportPicture(image, siteRoot, className, priority = false) {
  if (!image) return '';
  const base = siteRoot + 'assets/results/media/' + image.file;
  const wideSource = image.wideWidth
    ? `srcset="${base}.webp ${image.width}w, ${base}-wide.webp ${image.wideWidth}w" sizes="100vw"`
    : '';
  const mobileMedia = image.mobileMedia || `(max-width: ${image.mobileMaxWidth || 620}px)`;
  return `<picture class="${className}">
      <source media="${mobileMedia}" srcset="${base}-mobile.webp" width="${image.mobileWidth}" height="${image.mobileHeight}">
      <img src="${base}.webp" ${wideSource} alt="${image.alt}" width="${image.width}" height="${image.height}" ${priority ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">
    </picture>`;
}
