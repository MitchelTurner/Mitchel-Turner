import {
  booksByShelf,
  booksForTopic,
  libraryHref,
  noteHref,
  notesForTopic,
  shelfId,
} from '../library/books'
import BookGallery from './BookGallery'

export default function Library({ topic }: { topic: string | null }) {
  const books = booksForTopic(topic)
  const notes = notesForTopic(topic)
  const groups = booksByShelf(books)

  const jumpTo = (id: string) => {
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    document.getElementById(id)?.scrollIntoView({
      behavior: reduce ? 'auto' : 'smooth',
      block: 'start',
    })
  }

  return (
    <section className="library">
      <div className="library-hero">
        <p className="kicker">Library</p>
        <h1>
          The books I’ve read, and the <em>thinking they changed.</em>
        </h1>
        <p className="library-dek">
          Each cover opens onto the essays: what I thought while reading, and how it adjusted my
          thinking on things here in town.
        </p>
      </div>

      {topic ? (
        <p className="library-filter">
          Filed under {topic}. <a href={libraryHref(null)}>All books</a>
        </p>
      ) : null}

      {groups.length > 1 ? (
        <nav className="shelf-nav" aria-label="Shelves">
          {groups.map((group) => (
            <button key={group.shelf} type="button" onClick={() => jumpTo(shelfId(group.shelf))}>
              {group.shelf}
            </button>
          ))}
        </nav>
      ) : null}

      {groups.length > 0 ? (
        groups.map((group) => (
          <div key={group.shelf} className="library-section" id={shelfId(group.shelf)}>
            <h2>{group.shelf}</h2>
            <BookGallery books={group.books} />
          </div>
        ))
      ) : notes.length === 0 ? (
        <p className="shelf-empty">
          {topic ? (
            <>
              Nothing filed under “{topic}”. <a href={libraryHref(null)}>All books</a>
            </>
          ) : (
            'Nothing on the shelf yet.'
          )}
        </p>
      ) : null}

      {!topic && books.length > 0 ? (
        <p className="shelf-note">More books will land here as I shelve them.</p>
      ) : null}

      {notes.length > 0 ? (
        <div className="library-aside-notes">
          <h2 className="library-aside-label">Other notes</h2>
          <ul>
            {notes.map((piece) => (
              <li key={piece.slug}>
                <a href={noteHref(piece.slug)}>{piece.title}</a>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </section>
  )
}
