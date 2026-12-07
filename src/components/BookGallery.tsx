import { bookHref, coverTone, essayCountLabel, type LibraryBook } from '../library/books'
import BookCover from './BookCover'

export default function BookGallery({ books }: { books: LibraryBook[] }) {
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
            {book.essays.length > 0 ? (
              <span className="book-card-essays">{essayCountLabel(book.essays.length)}</span>
            ) : null}
          </a>
        </li>
      ))}
    </ul>
  )
}
