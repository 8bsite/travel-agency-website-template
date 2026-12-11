/** departures: a table of seven 2027 departures with seats left and price, under a band of sleeper bars */
export default function Departures() {
  return (
    <section id="departures" data-8b-section="departures" aria-labelledby="departures-title">
      <div className="m-bars dp__bars" aria-hidden="true" data-8b-motion="rails">
        <span className="m-bars__run">
          <span className="m-bars__track" />
        </span>
      </div>
      <div className="dp__head">
        <h2 className="m-text-2" id="departures-title" data-8b-motion="glide">Departures 2027</h2>
        <p className="m-text-4">Seven departures, twelve seats each. A deposit of 20% holds yours; the rest is due sixty days before the train.</p>
      </div>
      <div className="m-surface dp__sheet">
        <div className="m-surface__body">
          <table>
            <caption className="visually-hidden">Departures in 2027 with seats left and price per person</caption>
            {" "}
            <thead>
              <tr>
                <th className="m-text-3" scope="col">Line</th>
                <th className="m-text-3" scope="col">Dates</th>
                <th className="m-text-3" scope="col">Seats left</th>
                <th className="m-text-3" scope="col">Per person</th>
                <th scope="col">
                  <span className="visually-hidden">Reserve</span>
                </th>
              </tr>
            </thead>
            <tbody data-8b-items=":scope > tr">
              <tr>
                <td className="m-text-5 dp__line">Tuscan</td>
                <td className="m-text">12–16 April</td>
                <td className="m-text">4 of 12</td>
                <td className="m-text dp__price">€2,480</td>
                <td className="dp__go">
                  <a className="m-link" href="#contact">Reserve</a>
                </td>
              </tr>
              <tr>
                <td className="m-text-5 dp__line">Umbrian</td>
                <td className="m-text">3–7 May</td>
                <td className="m-text">7 of 12</td>
                <td className="m-text dp__price">€2,390</td>
                <td className="dp__go">
                  <a className="m-link" href="#contact">Reserve</a>
                </td>
              </tr>
              <tr>
                <td className="m-text-5 dp__line">Riviera</td>
                <td className="m-text">24–28 May</td>
                <td className="m-text">2 of 12</td>
                <td className="m-text dp__price">€2,650</td>
                <td className="dp__go">
                  <a className="m-link" href="#contact">Reserve</a>
                </td>
              </tr>
              <tr>
                <td className="m-text-5 dp__line">Tuscan</td>
                <td className="m-text">14–18 June</td>
                <td className="m-text">9 of 12</td>
                <td className="m-text dp__price">€2,480</td>
                <td className="dp__go">
                  <a className="m-link" href="#contact">Reserve</a>
                </td>
              </tr>
              <tr>
                <td className="m-text-5 dp__line">Langhe</td>
                <td className="m-text">13–17 September</td>
                <td className="m-text">6 of 12</td>
                <td className="m-text dp__price">€2,720</td>
                <td className="dp__go">
                  <a className="m-link" href="#contact">Reserve</a>
                </td>
              </tr>
              <tr>
                <td className="m-text-5 dp__line">Umbrian</td>
                <td className="m-text">4–8 October</td>
                <td className="m-text">12 of 12</td>
                <td className="m-text dp__price">€2,390</td>
                <td className="dp__go">
                  <a className="m-link" href="#contact">Reserve</a>
                </td>
              </tr>
              <tr>
                <td className="m-text-5 dp__line">Langhe</td>
                <td className="m-text">18–22 October</td>
                <td className="m-text">5 of 12</td>
                <td className="m-text dp__price">€2,720</td>
                <td className="dp__go">
                  <a className="m-link" href="#contact">Reserve</a>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      <p className="m-text dp__note">Need other dates? Groups of eight or more can have any line on their own dates.</p>
    </section>
  );
}
