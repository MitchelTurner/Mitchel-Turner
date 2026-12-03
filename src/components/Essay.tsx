import NotFound from './NotFound'
import Prose from './Prose'
import { formatDate, readingLabel, type Piece } from '../reading/parse'
import { getPiece, pieces } from '../reading/load'

function topicHref(topic: string): string {
  return `#reading?topic=${encodeURIComponent(topic)}`
}

function noteHref(slug: string): string {
  return `#reading/${encodeURIComponent(slug)}`
}

function Related({ current }: { current: string }) {
  const more = pieces.filter((piece) => piece.slug !== current).slice(0, 3)
  if (more.length === 0) return null

  return (
    <section className="related" aria-label="More on the shelf">
      <h2 className="label">More on the shelf</h2>
      <div className="note-list">
        {more.map((piece) => (
          <a key={piece.slug} className="note-row" href={noteHref(piece.slug)}>
            <p className="when">
              {[formatDate(piece.date), readingLabel(piece.minutes)].filter(Boolean).join(' · ')}
            </p>
            <h3>{piece.title}</h3>
            {piece.book && (
              <p className="book-line">
                <em>{piece.book}</em>
                {piece.author ? ` · ${piece.author}` : ''}
              </p>
            )}
          </a>
        ))}
      </div>
    </section>
  )
}

function LibraryCard({ piece }: { piece: Piece }) {
  if (!piece.book && !piece.author) return null
  return (
    <aside className="library-card">
      <p className="when">On the book</p>
      {piece.book && <p className="book-title">{piece.book}</p>}
      {piece.author && <p className="book-author">{piece.author}</p>}
    </aside>
  )
}

export default function Essay({ slug }: { slug: string }) {
  const piece = getPiece(slug)
  if (!piece) return <NotFound />

  const meta = [formatDate(piece.date), readingLabel(piece.minutes)].filter(Boolean).join(' · ')

  return (
    <article className="essay">
      <a className="back-link" href="#reading">
        All notes
      </a>
      <p className="kicker">
        {piece.topics.length > 0 ? (
          <span>
            {piece.topics.map((topic, index) => (
              <span key={topic}>
                {index > 0 ? ' · ' : ''}
                <a href={topicHref(topic)}>{topic}</a>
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
