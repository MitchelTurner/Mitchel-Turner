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
  | { name: 'reading'; topic: string | null }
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

  if (parts[0] !== 'reading') return { name: 'not-found' }
  if (parts.length === 1) return { name: 'reading', topic }
  if (parts.length === 2 && parts[1] !== 'template' && !parts[1].startsWith('_')) {
    return { name: 'piece', slug: parts[1] }
  }
  return { name: 'not-found' }
}

/** Changes when the page changes. Topic filters stay on the same page. */
export function routePath(route: Route): string {
  switch (route.name) {
    case 'piece':
      return `piece:${route.slug}`
    case 'reading':
      return 'reading'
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
