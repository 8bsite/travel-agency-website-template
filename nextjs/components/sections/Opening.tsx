import type { CSSProperties } from 'react';
import OpeningSection from '@/components/ui/OpeningSection';

/** opening: two screens: a full-bleed landscape under a two-line title, intro and buttons, then a carriage screen with a window photo and three facts (animation: scene:opening) */
export default function Opening() {
  return (
    <OpeningSection id="opening" data-8b-section="opening" aria-labelledby="opening-title">
      <div className="op__view">
        <div className="op__intro">
          <div className="op__drift">
            <img className="op__photo" src="https://images.unsplash.com/photo-1657544942407-5917cda9dd0e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dmFsJTIwZCUyN29yY2lhfGVufDF8MHx8fDE3OTEzNjU4Mjl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="Morning mist over green Tuscan hills, a farmhouse among cypresses" width="1600" height="1000" fetchPriority="high" />
          </div>
        </div>
        <div className="op__shade" />
      </div>
      <div className="op__one">
        <div className="op__plate">
          <h1 className="m-text-2 op__title" id="opening-title" style={{ '--len': "12" } as CSSProperties}>
            <span className="op__line">
              <span className="op__rise">Slow trains.</span>
            </span>
            <span className="op__line">
              <span className="op__rise">Three stops.</span>
            </span>
          </h1>
          <div className="op__side">
            <p className="m-text-4">Five-day journeys on Italy's regional lines, twelve travellers at a time, with a weaver, a carver or a shoemaker waiting at every stop.</p>
            <div className="op__actions">
              <a className="m-btn" href="#journeys">
                <span className="m-btn__label" data-label="See the 2027 lines">See the 2027 lines</span>
              </a>
              {" "}
              <a className="m-link" href="#contact">Ask for a seat</a>
            </div>
          </div>
        </div>
        <div className="m-bars op__band" aria-hidden="true">
          <span className="m-bars__run">
            <span className="m-bars__track" />
          </span>
        </div>
      </div>
      <div className="op__two">
        <figure className="m-window op__window">
          <img className="op__still" src="https://images.unsplash.com/photo-1657544942407-5917cda9dd0e?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8N3x8dmFsJTIwZCUyN29yY2lhfGVufDF8MHx8fDE3OTEzNjU4Mjl8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="" width="1600" height="1000" />
        </figure>
        <div className="op__text">
          <h2 className="m-text-2">Every line runs the same way</h2>
          <p className="m-text">We leave Florence on a Monday morning by regional train. Three towns, a day and a half in each, a working studio opened for us at every one, family-run rooms and long dinners. Back on platform three on Friday afternoon.</p>
          <dl className="op__facts">
            <div>
              <dt className="m-text-3">Twelve seats</dt>
              <dd className="m-text">One carriage section booked for the group. Never a coach.</dd>
            </div>
            <div>
              <dt className="m-text-3">One host</dt>
              <dd className="m-text">A Florentine who rides with you from the first platform to the last.</dd>
            </div>
            <div>
              <dt className="m-text-3">Three studios</dt>
              <dd className="m-text">A morning at the bench with the person who works there.</dd>
            </div>
          </dl>
        </div>
      </div>
    </OpeningSection>
  );
}
