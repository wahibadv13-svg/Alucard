const prefetchedUrls = new Set<string>();

export function toGridThumbUrl(url?: string): string | undefined {
  if (!url) return undefined;
  if (url.startsWith('assets/opt/') && !url.startsWith('assets/opt/thumbs/')) {
    return url.replace(/^assets\/opt\//, 'assets/opt/thumbs/');
  }
  return url;
}

export function prefetchImage(url?: string): void {
  if (!url || typeof window === 'undefined' || prefetchedUrls.has(url)) return;
  prefetchedUrls.add(url);
  const img = new Image();
  img.decoding = 'async';
  img.src = url;
}
