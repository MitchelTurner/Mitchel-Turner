import { bookHref, booksForTopic, coverTone, essayCountLabel } from '../library/books'
import BookCover from './BookCover'

export default function BookGallery({ topic = null }: { topic?: string | null }) {
  const books = booksForTopic(topic)
  if (books.length === 0) return null

  return (
    <ul className="library-grid">
      {books.map((book) => (
        <li key={book.slug}>
          <a className="book-card" href={bookHref(book.slug)}>
            <BookCover
              title={book.title}
              author={book.author}
              year={book.year}
              tone={coverTone(book.slug, book.tone)}
            />
            <span className="book-ledge" aria-hidden="true" />
            <span
              className={book.essays.length > 0 ? 'book-card-essays' : 'book-card-essays is-quiet'}
            >
              {essayCountLabel(book.essays.length)}
            </span>
          </a>
        </li>
      ))}
    </ul>
  )
}
