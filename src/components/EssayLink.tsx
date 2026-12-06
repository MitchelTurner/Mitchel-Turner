import { noteHref } from '../library/books'
import { formatDate, readingLabel, type Piece } from '../reading/parse'

export default function EssayLink({
  piece,
  showBook = false,
}: {
  piece: Piece
  showBook?: boolean
}) {
  const meta = [formatDate(piece.date), readingLabel(piece.minutes)].filter(Boolean).join(' · ')

  return (
    <a className="note-row" href={noteHref(piece.slug)}>
      {meta && <p className="when">{meta}</p>}
      <h3>{piece.title}</h3>
      {piece.summary && <p>{piece.summary}</p>}
      {showBook && (piece.book || piece.author) ? (
        <p className="book-line">
          {piece.book && <em>{piece.book}</em>}
          {piece.book && piece.author ? ' · ' : null}
          {piece.author}
        </p>
      ) : null}
    </a>
  )
}
