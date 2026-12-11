import type { CSSProperties } from 'react';

/** journeys: four ticket cards with photo, stops, description, price and a Dates button (animation: scene:journeys) */
export default function Journeys() {
  return (
    <section id="journeys" data-8b-section="journeys" aria-labelledby="journeys-title">
      <div className="jr__head">
        <h2 className="m-text-2" id="journeys-title">Four lines for 2027</h2>
        <p className="m-text-4">Every line runs Monday to Friday from Florence. Prices are per person sharing a room, trains, rooms and studios included.</p>
      </div>
      <div className="jr__table" data-8b-items=":scope > .jr__ticket" data-8b-fixed="4">
        <article className="m-surface jr__ticket" style={{ '--journeys-article-m-surface-rotate-from': "-13.2deg", '--journeys-article-m-surface-rotate-to': "-1.2deg" } as CSSProperties}>
          <div className="m-surface__body">
            <figure className="jr__photo">
              <img src="https://images.unsplash.com/photo-1653843034003-467e337f4c99?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8dmFsJTIwZCUyN29yY2lhfGVufDF8MHx8fDE3OTEzNjU4Mjl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=690&q=60" alt="A road lined with cypress trees winding across golden Tuscan fields" width="1600" height="901" loading="lazy" />
            </figure>
            <div className="jr__info">
              <h3 className="m-text-5">The Tuscan Line</h3>
              <p className="m-text-3 jr__stops">Prato · Carrara · San Miniato</p>
              <p className="m-text">Wool, marble and leather: a mill archive, a quarry bench and a shoemaker's table.</p>
              <div className="jr__foot">
                <p className="jr__price">
                  <span className="m-text-3">From</span>
                  <strong>€2,480</strong>
                </p>
                <a className="m-btn-2" href="#departures">
                  <span className="m-btn__label" data-label="Dates">Dates</span>
                </a>
              </div>
            </div>
          </div>
        </article>
        <article className="m-surface jr__ticket" style={{ '--journeys-article-m-surface-rotate-from': "10.4deg", '--journeys-article-m-surface-rotate-to': "1.4deg" } as CSSProperties}>
          <div className="m-surface__body">
            <figure className="jr__photo">
              <img src="https://images.unsplash.com/photo-1595359170695-7d7df4f23d4a?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8dW1icmlhfGVufDF8MHx8fDE3OTEzNjc1NTF8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=540&q=60" alt="An Umbrian hill town above a field of red poppies" width="1600" height="1118" loading="lazy" />
            </figure>
            <div className="jr__info">
              <h3 className="m-text-5">The Umbrian Line</h3>
              <p className="m-text-3 jr__stops">Deruta · Montefalco · Spello</p>
              <p className="m-text">A majolica workshop, a family cellar of Sagrantino and the flower painters of Spello.</p>
              <div className="jr__foot">
                <p className="jr__price">
                  <span className="m-text-3">From</span>
                  <strong>€2,390</strong>
                </p>
                <a className="m-btn-2" href="#departures">
                  <span className="m-btn__label" data-label="Dates">Dates</span>
                </a>
              </div>
            </div>
          </div>
        </article>
        <article className="m-surface jr__ticket" style={{ '--journeys-article-m-surface-rotate-from': "-5.2deg", '--journeys-article-m-surface-rotate-to': "0.8deg" } as CSSProperties}>
          <div className="m-surface__body">
            <figure className="jr__photo">
              <img src="https://images.unsplash.com/photo-1786339904237-65732cd9a192?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8aXRhbGlhbiUyMHRyYWluJTIwc3RhdGlvbiUyMHBsYXRmb3JtfGVufDF8MHx8fDE3OTEzNjU4Nzh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=520&q=60" alt="A small station platform above the sea on the Ligurian coast" width="1600" height="1067" loading="lazy" />
            </figure>
            <div className="jr__info">
              <h3 className="m-text-5">The Riviera Line</h3>
              <p className="m-text-3 jr__stops">Camogli · Chiavari · Manarola</p>
              <p className="m-text">A sail loft, the chair makers of Chiavari and a vineyard terraced into the cliff.</p>
              <div className="jr__foot">
                <p className="jr__price">
                  <span className="m-text-3">From</span>
                  <strong>€2,650</strong>
                </p>
                <a className="m-btn-2" href="#departures">
                  <span className="m-btn__label" data-label="Dates">Dates</span>
                </a>
              </div>
            </div>
          </div>
        </article>
        <article className="m-surface jr__ticket" style={{ '--journeys-article-m-surface-rotate-from': "15.4deg", '--journeys-article-m-surface-rotate-to': "1.4deg" } as CSSProperties}>
          <div className="m-surface__body">
            <figure className="jr__photo">
              <img src="https://images.unsplash.com/photo-1606075160216-aeaa1b0aa1ec?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bGFuZ2hlJTIwdmluZXlhcmRzfGVufDF8MHx8fDE3OTEzNjc1MTh8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=610&q=60" alt="Rows of autumn vines running toward distant hills" width="1600" height="1060" loading="lazy" />
            </figure>
            <div className="jr__info">
              <h3 className="m-text-5">The Langhe Line</h3>
              <p className="m-text-3 jr__stops">Alba · Barolo · Bra</p>
              <p className="m-text">A cooper's yard, a hazelnut roaster and the cheese caves under Bra's old town.</p>
              <div className="jr__foot">
                <p className="jr__price">
                  <span className="m-text-3">From</span>
                  <strong>€2,720</strong>
                </p>
                <a className="m-btn-2" href="#departures">
                  <span className="m-btn__label" data-label="Dates">Dates</span>
                </a>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
