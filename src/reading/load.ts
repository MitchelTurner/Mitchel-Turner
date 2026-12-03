import { parsePiece, type Piece } from './parse'

const modules = import.meta.glob('./*.md', {
  query: '?raw',
  import: 'default',
  eager: true,
}) as Record<string, string>

function slugFromPath(path: string): string {
  const file = path.split('/').pop() ?? path
  return file.replace(/\.md$/i, '')
}

function byDate(a: Piece, b: Piece): number {
  const date = b.date.localeCompare(a.date)
  if (date !== 0) return date
  return a.title.localeCompare(b.title)
}

/** Published notes, newest first. Drafts and the starter template stay off the site. */
export const pieces: Piece[] = Object.entries(modules)
  .map(([path, raw]) => parsePiece(slugFromPath(path), raw))
  .filter((piece) => !piece.draft && piece.slug !== 'template' && !piece.slug.startsWith('_'))
  .sort(byDate)

export function getPiece(slug: string): Piece | undefined {
  return pieces.find((piece) => piece.slug === slug)
}

export function pieceTopics(list: Piece[] = pieces): string[] {
  const seen = new Set<string>()
  const topics: string[] = []
  for (const piece of list) {
    for (const topic of piece.topics) {
      const key = topic.toLocaleLowerCase()
      if (seen.has(key)) continue
      seen.add(key)
      topics.push(topic)
    }
  }
  return topics.sort((a, b) => a.localeCompare(b))
}
