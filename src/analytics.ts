declare global {
  interface Window {
    dataLayer?: unknown[]
    gtag?: (...args: unknown[]) => void
  }
}

/** Record the current URL. The tag in index.html does not auto-send, because hash routes change without a new load. */
export function trackPageView(): void {
  const gtag = window.gtag
  if (typeof gtag !== 'function') return
  const { pathname, search, hash, href } = window.location
  gtag('event', 'page_view', {
    page_title: document.title,
    page_location: href,
    page_path: `${pathname}${search}${hash}`,
  })
}
