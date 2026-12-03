import { formatDate, pieceHasTopic, readingLabel, type Piece } from '../reading/parse'
import { pieceTopics, pieces } from '../reading/load'

function metaLine(piece: Piece): string {
  const bits = [formatDate(piece.date), readingLabel(piece.minutes)].filter(Boolean)
  return bits.join(' · ')
}

function BookLine({ piece }: { piece: Piece }) {
  if (!piece.book && !piece.author) return null
  return (
    <p className="book-line">
      {piece.book && <em>{piece.book}</em>}
      {piece.book && piece.author ? ' · ' : null}
      {piece.author}
    </p>
  )
}

function noteHref(slug: string): string {
  return `#reading/${encodeURIComponent(slug)}`
}

function topicHref(topic: string | null): string {
  if (!topic) return '#reading'
  return `#reading?topic=${encodeURIComponent(topic)}`
}

export function ShelfTease() {
  const latest = pieces[0]

  return (
    <section className="block shelf-tease" id="shelf">
      <h2 className="label">Reading</h2>
      {latest ? (
        <>
          <p className="when">{metaLine(latest)}</p>
          <h3>
            <a href={noteHref(latest.slug)}>{latest.title}</a>
          </h3>
          {latest.summary && <p className="tease-summary">{latest.summary}</p>}
          <BookLine piece={latest} />
          <a className="more-link" href="#reading">
            All notes
          </a>
        </>
      ) : (
        <>
          <p className="tease-summary">Notes on books, and the ideas they leave behind.</p>
          <a className="more-link" href="#reading">
            Open the shelf
          </a>
        </>
      )}
    </section>
  )
}

export default function Shelf({ topic }: { topic: string | null }) {
  const topics = pieceTopics()
  const filtered = topic ? pieces.filter((piece) => pieceHasTopic(piece, topic)) : pieces
  const [lead, ...rest] = filtered

  return (
    <section className="shelf">
      <div className="shelf-hero">
        <p className="kicker">Reading</p>
        <h1>
          Notes on books, and the <em>ideas they leave behind.</em>
        </h1>
        <p className="shelf-dek">
          Mostly what I’m thinking after I close the cover. Not a rating, and not a plot recap.
        </p>
      </div>

      {topics.length > 1 && (
        <nav className="topic-row" aria-label="Topics">
          <a href={topicHref(null)} aria-current={!topic ? 'true' : undefined}>
            All
          </a>
          {topics.map((item) => {
            const selected = topic?.toLocaleLowerCase() === item.toLocaleLowerCase()
            return (
              <a key={item} href={topicHref(item)} aria-current={selected ? 'true' : undefined}>
                {item}
              </a>
            )
          })}
        </nav>
      )}

      {topic && filtered.length > 0 ? (
        <div className="note-list is-standalone">
          {filtered.map((piece) => (
            <a key={piece.slug} className="note-row" href={noteHref(piece.slug)}>
              <p className="when">{metaLine(piece)}</p>
              <h3>{piece.title}</h3>
              {piece.summary && <p>{piece.summary}</p>}
              <BookLine piece={piece} />
            </a>
          ))}
        </div>
      ) : lead ? (
        <>
          <a className="feature" href={noteHref(lead.slug)}>
            <p className="when">{metaLine(lead)}</p>
            <h2>{lead.title}</h2>
            {lead.summary && <p>{lead.summary}</p>}
            <BookLine piece={lead} />
          </a>
          {rest.length > 0 && (
            <div className="note-list">
              {rest.map((piece) => (
                <a key={piece.slug} className="note-row" href={noteHref(piece.slug)}>
                  <p className="when">{metaLine(piece)}</p>
                  <h3>{piece.title}</h3>
                  {piece.summary && <p>{piece.summary}</p>}
                  <BookLine piece={piece} />
                </a>
              ))}
            </div>
          )}
        </>
      ) : (
        <p className="shelf-empty">
          {topic ? (
            <>
              Nothing filed under “{topic}” yet. <a href="#reading">All notes</a>
            </>
          ) : (
            'Nothing on the shelf yet.'
          )}
        </p>
      )}

      {!topic && pieces.length > 0 && (
        <p className="shelf-note">More notes will land here as I finish them.</p>
      )}
    </section>
  )
}
