import { pieceHasTopic, type Piece } from '../reading/parse'
import { pieces } from '../reading/load'
import { catalog, shelves, slugify, type CatalogBook } from './catalog'

export type LibraryBook = {
  slug: string
  title: string
  author: string
  section?: string
  year?: number
  note?: string
  tone?: CatalogBook['tone']
  essays: Piece[]
}

function titlesMatch(a: string, b: string): boolean {
  return a.trim().toLocaleLowerCase() === b.trim().toLocaleLowerCase()
}

function catalogBookFor(titleOrSlug: string): CatalogBook | undefined {
  const slug = slugify(titleOrSlug)
  const raw = titleOrSlug.trim()
  return catalog.find(
    (book) => book.slug === slug || book.slug === raw || titlesMatch(book.title, titleOrSlug),
  )
}

function surname(author: string): string {
  const parts = author.trim().split(/\s+/).filter(Boolean)
  return (parts[parts.length - 1] ?? author).toLocaleLowerCase()
}

function libraryBooks(): LibraryBook[] {
  const map = new Map<string, LibraryBook>()

  for (const book of catalog) {
    map.set(book.slug, {
      slug: book.slug,
      title: book.title,
      author: book.author,
      section: book.section,
      year: book.year,
      note: book.note,
      tone: book.tone,
      essays: [],
    })
  }

  for (const piece of pieces) {
    const named = piece.book?.trim()
    if (!named) continue
    const known = catalogBookFor(named)
    const slug = known?.slug ?? slugify(named)
    if (!slug) continue

    let entry = map.get(slug)
    if (!entry) {
      entry = {
        slug,
        title: named,
        author: piece.author?.trim() ?? '',
        essays: [],
      }
      map.set(slug, entry)
    } else if (!entry.author && piece.author?.trim()) {
      entry.author = piece.author.trim()
    }
    entry.essays.push(piece)
  }

  const ordered: LibraryBook[] = []
  const seen = new Set<string>()
  for (const book of catalog) {
    const entry = map.get(book.slug)
    if (!entry) continue
    ordered.push(entry)
    seen.add(book.slug)
  }

  const rest = [...map.values()].filter((book) => !seen.has(book.slug))
  rest.sort((a, b) => {
    const byAuthor = surname(a.author).localeCompare(surname(b.author))
    if (byAuthor !== 0) return byAuthor
    return a.title.localeCompare(b.title)
  })

  return [...ordered, ...rest]
}

export function getBook(slug: string): LibraryBook | undefined {
  return libraryBooks().find((book) => book.slug === slug)
}

export function bookForPiece(piece: Piece): LibraryBook | undefined {
  const named = piece.book?.trim()
  if (!named) return undefined
  const known = catalogBookFor(named)
  const slug = known?.slug ?? slugify(named)
  if (!slug) return undefined
  return getBook(slug)
}

export function booksByShelf(books: LibraryBook[]): { shelf: string; books: LibraryBook[] }[] {
  const listed = new Set<string>(shelves)
  const groups: { shelf: string; books: LibraryBook[] }[] = shelves
    .map((shelf) => ({
      shelf,
      books: books.filter((book) => book.section === shelf),
    }))
    .filter((group) => group.books.length > 0)

  const rest = books.filter((book) => !book.section || !listed.has(book.section))
  if (rest.length > 0) groups.push({ shelf: 'Other', books: rest })
  return groups
}

export function shelfId(shelf: string): string {
  return `shelf-${slugify(shelf)}`
}

export function booksForTopic(topic: string | null): LibraryBook[] {
  const books = libraryBooks()
  if (!topic) return books
  return books.filter((book) => book.essays.some((piece) => pieceHasTopic(piece, topic)))
}

export function notesForTopic(topic: string | null): Piece[] {
  const notes = pieces.filter((piece) => !piece.book?.trim())
  if (!topic) return notes
  return notes.filter((piece) => pieceHasTopic(piece, topic))
}

const COVER_TONES = 4

export function coverTone(slug: string, preferred?: number): number {
  if (preferred !== undefined && preferred >= 0 && preferred < COVER_TONES) return preferred
  let hash = 0
  for (let i = 0; i < slug.length; i++) hash = (hash * 33 + slug.charCodeAt(i)) >>> 0
  return hash % COVER_TONES
}

export function bookHref(slug: string): string {
  return `#library/${encodeURIComponent(slug)}`
}

export function libraryHref(topic?: string | null): string {
  if (!topic) return '#library'
  return `#library?topic=${encodeURIComponent(topic)}`
}

export function noteHref(slug: string): string {
  return `#reading/${encodeURIComponent(slug)}`
}

export function essayCountLabel(count: number): string {
  if (count === 0) return 'No essay yet'
  if (count === 1) return '1 essay'
  return `${count} essays`
}
