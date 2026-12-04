import { INSTAGRAM_URL, PHONE_DISPLAY, PHONE_TEL } from '../data/site'

export default function Connect() {
  return (
    <section className="connect" id="connect">
      <div className="contact">
        <span className="caption">Get in touch</span>
        <p>
          <a href={PHONE_TEL}>{PHONE_DISPLAY}</a>
        </p>
        <p>Ketchikan, Alaska 99901</p>
        <p>Best reached Mon–Fri, 9–5</p>
        <p className="tip">
          <strong>Have a tip?</strong> Text the number above or send a DM on{' '}
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener">
            Instagram
          </a>
          . Anything from council to the docks.
        </p>
      </div>
    </section>
  )
}
