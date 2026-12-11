/** included: a ticket listing what is covered and a stub listing what is not (animation: scene:included) */
export default function Included() {
  return (
    <section id="included" data-8b-section="included" aria-labelledby="included-title">
      <div className="in__head">
        <h2 className="m-text-2" id="included-title">One ticket covers it</h2>
        <p className="m-text-4">One price from the Monday platform to the Friday platform. The stub lists what stays with you.</p>
      </div>
      <div className="in__ticket">
        <div className="m-surface in__main">
          <div className="m-surface__body">
            <h3 className="m-text-5">Covered</h3>
            <ul className="in__list">
              <li className="m-text"><span className="in__hole" aria-hidden="true" />Every train, with seats reserved together</li>
              <li className="m-text"><span className="in__hole" aria-hidden="true" />Four nights in family-run rooms, private bathroom</li>
              <li className="m-text"><span className="in__hole" aria-hidden="true" />Three studio mornings and the materials you use</li>
              <li className="m-text"><span className="in__hole" aria-hidden="true" />Eight meals with wine: four lunches, four dinners</li>
              <li className="m-text"><span className="in__hole" aria-hidden="true" />Your host, from Florence back to Florence</li>
              <li className="m-text"><span className="in__hole" aria-hidden="true" />Luggage carried between hotels by van</li>
            </ul>
            <p className="m-text in__price">From <strong>€2,390</strong> per person sharing · single room +€340</p>
          </div>
        </div>
        <div className="m-surface in__stub">
          <div className="m-surface__body">
            <h3 className="m-text-5">Not covered</h3>
            <ul>
              <li className="m-text">Getting to Florence</li>
              <li className="m-text">Travel insurance</li>
              <li className="m-text">Two free evenings</li>
              <li className="m-text">Anything you buy from the makers</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
