import type { CSSProperties } from 'react';

/** footer: a band of sleeper bars, the large wordmark, three columns and a legal line with the Design: 8B credit */
export default function Footer() {
  return (
    <footer id="footer" data-8b-section="footer">
      <div className="m-bars ft__bars" aria-hidden="true" data-8b-motion="rails">
        <span className="m-bars__run">
          <span className="m-bars__track" />
        </span>
      </div>
      <p className="ft__mark" style={{ '--len': "11" } as CSSProperties}>Binario Tre</p>
      <div className="ft__cols">
        <div>
          <h2 className="m-text-3">Binario Tre Viaggi</h2>
          <p className="m-text">Via Esempio 1, 50100 Firenze<br /><a data-8b-placeholder="phone" className="m-link" href="tel:+390550000000">+39 055 000 0000</a> · <a data-8b-placeholder="email" className="m-link" href="mailto:posti@binario-tre.example">posti@binario-tre.example</a></p>
        </div>
        <div>
          <h2 className="m-text-3">Travel</h2>
          <p className="ft__links">
            <a className="m-link" href="#journeys">The lines</a>
            <a className="m-link" href="#departures">Departures</a>
            <a className="m-link" href="#private">Private carriages</a>
          </p>
        </div>
        <div>
          <h2 className="m-text-3">Help</h2>
          <p className="ft__links">
            <a className="m-link" href="#faq">Questions</a>
            <a className="m-link" href="#contact">Contact</a>
            <a className="m-link" href="#faq">Booking terms</a>
          </p>
        </div>
      </div>
      <p className="ft__small">© 2026 Binario Tre Viaggi S.r.l. · Licensed tour operator, Regione Toscana · VAT IT 00000000000 · Design: <a href="https://8b.com/" style={{ color: "inherit" }} data-8b-credit="">8B</a></p>
    </footer>
  );
}
