import { coverTone, getBook, libraryHref } from '../library/books'
import BookCover from './BookCover'
import EssayLink from './EssayLink'
import NotFound from './NotFound'

export default function BookPage({ slug }: { slug: string }) {
  const book = getBook(slug)
  if (!book) return <NotFound />

  return (
    <article className="book-page">
      <a className="back-link" href={libraryHref(null)}>
        Library
      </a>
      <div className="book-layout">
        <BookCover
          title={book.title}
          author={book.author}
          year={book.year}
          tone={coverTone(book.slug, book.tone)}
          decorative
        />
        <div className="book-copy">
          <p className="kicker">{book.section || book.author || 'Book'}</p>
          <h1>
            <em>{book.title}</em>
          </h1>
          {book.section && book.author ? <p className="book-by">{book.author}</p> : null}
          {book.year ? <p className="book-year">{book.year}</p> : null}
          {book.note ? <p className="library-dek">{book.note}</p> : null}
        </div>
      </div>

      <section className="book-essays" aria-label="Essays">
        <h2 className="label">Essays</h2>
        {book.essays.length > 0 ? (
          <div className="note-list">
            {book.essays.map((piece) => (
              <EssayLink key={piece.slug} piece={piece} />
            ))}
          </div>
        ) : (
          <p className="shelf-empty">I haven’t written on this one yet.</p>
        )}
      </section>
    </article>
  )
}
