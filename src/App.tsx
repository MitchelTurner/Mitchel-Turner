import { useEffect, useRef } from 'react'
import BookPage from './components/Book'
import Connect from './components/Connect'
import Essay from './components/Essay'
import Home from './components/Home'
import { FacebookIcon, InstagramIcon } from './components/Icons'
import Library from './components/Library'
import NotFound from './components/NotFound'
import { FACEBOOK_URL, INSTAGRAM_URL } from './data/site'
import { trackPageView } from './analytics'
import { getBook } from './library/books'
import { getPiece } from './reading/load'
import { routePath, useRoute, type Route } from './route'

const HOME_TITLE = 'Mitchel Turner — Journalism & Research, Ketchikan, Alaska'

function scrollFor(route: Route) {
  if (route.name !== 'home') {
    window.scrollTo(0, 0)
    return
  }
  const id = window.location.hash.replace(/^#/, '').split('?')[0]
  if (!id || id === 'top') {
    window.scrollTo(0, 0)
    return
  }
  document.getElementById(id)?.scrollIntoView()
}

export default function App() {
  const route = useRoute()
  const path = routePath(route)
  const mainRef = useRef<HTMLElement>(null)
  const seenPath = useRef<string | null>(null)

  useEffect(() => {
    const base = 'Mitchel Turner'
    let title = HOME_TITLE
    if (route.name === 'library') {
      title = route.topic ? `${route.topic} — Library — ${base}` : `Library — ${base}`
    } else if (route.name === 'book') {
      const book = getBook(route.slug)
      title = book ? `${book.title} — Library — ${base}` : `Not found — ${base}`
    } else if (route.name === 'piece') {
      const piece = getPiece(route.slug)
      title = piece ? `${piece.title} — ${base}` : `Not found — ${base}`
    } else if (route.name === 'not-found') {
      title = `Not found — ${base}`
    }
    document.title = title
    trackPageView()
  }, [route])

  useEffect(() => {
    const first = seenPath.current === null
    const pathChanged = seenPath.current !== path
    seenPath.current = path
    if (first) {
      if (route.name === 'home' && window.location.hash) scrollFor(route)
      return
    }
    if (!pathChanged) return
    scrollFor(route)
    if (route.name === 'home') return
    const heading = mainRef.current?.querySelector('h1')
    if (heading instanceof HTMLElement) {
      heading.tabIndex = -1
      heading.focus({ preventScroll: true })
    }
  }, [path, route])

  return (
    <>
      <div className="atmos" aria-hidden="true" />
      <div className="wrap">
        <header className="masthead">
          <a className="wordmark" href="#top">
            Mitchel&nbsp;Turner
          </a>
          <div className="mast-side">
            <nav className="mast-nav" aria-label="Menu">
              <a
                href="#library"
                aria-current={
                  route.name === 'library' || route.name === 'book' || route.name === 'piece'
                    ? 'page'
                    : undefined
                }
              >
                Library
              </a>
            </nav>
            <p className="mast-meta">
              Journalism · Research
              <br />
              Ketchikan, Alaska
            </p>
          </div>
        </header>

        <main ref={mainRef}>
          {route.name === 'home' && <Home />}
          {route.name === 'library' && <Library topic={route.topic} />}
          {route.name === 'book' && <BookPage slug={route.slug} />}
          {route.name === 'piece' && <Essay slug={route.slug} />}
          {route.name === 'not-found' && <NotFound />}
          <Connect />
        </main>

        <footer className="site-footer">
          <div className="footer-id">
            <p>© 2026 Mitchel Turner</p>
            <nav className="footer-nav" aria-label="Menu">
              <a
                href="#library"
                aria-current={
                  route.name === 'library' || route.name === 'book' || route.name === 'piece'
                    ? 'page'
                    : undefined
                }
              >
                Library
              </a>
            </nav>
          </div>
          <div className="footer-links">
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener" aria-label="Instagram">
              <InstagramIcon />
            </a>
            <a href={FACEBOOK_URL} target="_blank" rel="noopener" aria-label="Facebook">
              <FacebookIcon />
            </a>
          </div>
        </footer>
      </div>
    </>
  )
}
