import { bookForPiece, bookHref, libraryHref } from '../library/books'
import { formatDate, readingLabel, type Piece } from '../reading/parse'
import { getPiece, pieces } from '../reading/load'
import EssayLink from './EssayLink'
import NotFound from './NotFound'
import Prose from './Prose'

function Related({ current }: { current: string }) {
  const more = pieces.filter((piece) => piece.slug !== current).slice(0, 3)
  if (more.length === 0) return null

  return (
    <section className="related" aria-label="More in the library">
      <h2 className="label">More in the library</h2>
      <div className="note-list">
        {more.map((piece) => (
          <EssayLink key={piece.slug} piece={piece} showBook />
        ))}
      </div>
    </section>
  )
}

function LibraryCard({ piece }: { piece: Piece }) {
  const book = bookForPiece(piece)
  if (!book) return null
  return (
    <a className="library-card" href={bookHref(book.slug)}>
      <p className="when">On the book</p>
      <p className="book-title">{book.title}</p>
      {book.author ? <p className="book-author">{book.author}</p> : null}
      <p className="library-card-more">In the library</p>
    </a>
  )
}

export default function Essay({ slug }: { slug: string }) {
  const piece = getPiece(slug)
  if (!piece) return <NotFound />

  const book = bookForPiece(piece)
  const meta = [formatDate(piece.date), readingLabel(piece.minutes)].filter(Boolean).join(' · ')

  return (
    <article className="essay">
      <a className="back-link" href={book ? bookHref(book.slug) : libraryHref(null)}>
        {book ? book.title : 'Library'}
      </a>
      <p className="kicker">
        {piece.topics.length > 0 ? (
          <span>
            {piece.topics.map((topic, index) => (
              <span key={topic}>
                {index > 0 ? ' · ' : ''}
                <a href={libraryHref(topic)}>{topic}</a>
              </span>
            ))}
          </span>
        ) : (
          'Note'
        )}
      </p>
      <h1>{piece.title}</h1>
      {piece.summary && <p className="essay-summary">{piece.summary}</p>}
      <div className="byline">
        <img src="./mitchel-turner.jpg" alt="" width={92} height={92} />
        <div>
          <p className="who">Mitchel Turner</p>
          {meta && <p className="byline-meta">{meta}</p>}
        </div>
      </div>
      <LibraryCard piece={piece} />
      <Prose blocks={piece.blocks} />
      <div className="endmark" aria-hidden="true" />
      <Related current={piece.slug} />
    </article>
  )
}
