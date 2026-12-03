import { coverage } from '../data/site'

export default function Conference() {
  return (
    <section className="block" id="following">
      <h2 className="label">Following</h2>
      <p className="note">
        The meetings I’m on through the winter. The record of what was said is at{' '}
        <a href="https://ktn.news" target="_blank" rel="noopener">
          ktn.news
        </a>
        .
      </p>
      <ol className="events">
        {coverage.map((event) => (
          <li key={event.id} className="event">
            <p className="when">{event.when}</p>
            <h3>{event.title}</h3>
            <p>{event.body}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}
