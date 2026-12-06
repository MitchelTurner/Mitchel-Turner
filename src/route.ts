import { useEffect, useState } from 'react'

const HOME_ANCHORS = new Set([
  'top',
  'about',
  'mission',
  'shelf',
  'planning-commission',
  'conference',
  'following',
  'follow',
  'connect',
])

export type Route =
  | { name: 'home' }
  | { name: 'library'; topic: string | null }
  | { name: 'book'; slug: string }
  | { name: 'piece'; slug: string }
  | { name: 'not-found' }

export function parseHash(hash: string): Route {
  const stripped = hash.startsWith('#') ? hash.slice(1) : hash
  const queryAt = stripped.indexOf('?')
  const pathPart = queryAt === -1 ? stripped : stripped.slice(0, queryAt)
  const query = queryAt === -1 ? '' : stripped.slice(queryAt + 1)

  let path = pathPart
  try {
    path = decodeURIComponent(pathPart)
  } catch {
    // Keep the raw hash when it isn't valid percent-encoding.
  }

  const topicParam = new URLSearchParams(query).get('topic')?.trim() ?? ''
  const topic = topicParam || null
  const parts = path.split('/').filter(Boolean)

  if (parts.length === 0 || (parts.length === 1 && HOME_ANCHORS.has(parts[0]))) {
    return { name: 'home' }
  }

  const section = parts[0]
  if (section !== 'library' && section !== 'reading') return { name: 'not-found' }

  // #reading still opens the library. Essays keep their #reading/<slug> addresses.
  if (parts.length === 1) return { name: 'library', topic }

  const slug = parts[1]
  if (parts.length !== 2 || !slug || slug === 'template' || slug.startsWith('_')) {
    return { name: 'not-found' }
  }
  if (section === 'reading') return { name: 'piece', slug }
  return { name: 'book', slug }
}

/** Changes when the page changes. Topic filters stay on the same page. */
export function routePath(route: Route): string {
  switch (route.name) {
    case 'piece':
      return `piece:${route.slug}`
    case 'book':
      return `book:${route.slug}`
    case 'library':
      return 'library'
    default:
      return route.name
  }
}

export function useRoute(): Route {
  const [route, setRoute] = useState(() => parseHash(window.location.hash))

  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash))
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return route
}
