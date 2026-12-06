/**
 * Books on the library page, in shelf order.
 * An essay is filed under a book when its `book` field matches the title or the slug.
 * A book can sit on the shelf before it has an essay.
 */
export type CatalogBook = {
  slug: string
  title: string
  author: string
  /** Publication year, printed on the cover. */
  year?: number
  /** One line on the book page. Not a review. */
  note?: string
  /** Cloth color, 0–3. Leave it out and the cover picks one from the title. */
  tone?: 0 | 1 | 2 | 3
}

export const catalog: CatalogBook[] = [
  {
    slug: 'good-strategy-bad-strategy',
    title: 'Good Strategy Bad Strategy',
    author: 'Richard Rumelt',
    year: 2011,
    tone: 0,
  },
]
