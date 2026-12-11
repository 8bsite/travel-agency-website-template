/** day: a sticky window that changes its view beside three timed entries, on a ground that turns from olive to brown to dark (animation: scene:day) */
export default function Day() {
  return (
    <section id="day" data-8b-section="day" aria-labelledby="day-title">
      <div className="dy__grid">
        <div className="dy__stage">
          <div className="m-window dy__window">
            <img className="dy__view" src="https://images.unsplash.com/photo-1732654796459-136e0368ad56?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8dmludGFnZSUyMHRyYWluJTIwY29tcGFydG1lbnR8ZW58MXwwfHx8MTc5MTM2NTg3OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=970&q=60" alt="Morning light along the narrow corridor of an old train carriage" width="1600" height="900" loading="lazy" />
            {" "}
            <img className="dy__view" src="https://images.unsplash.com/photo-1689781307118-030db9290d38?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8bG9uZyUyMHRhYmxlJTIwZGlubmVyJTIwb3V0ZG9vciUyMGl0YWx5fGVufDF8MHx8fDE3OTEzNjU4ODB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=820&q=60" alt="A long table laid for lunch under a vine pergola" width="1600" height="1067" loading="lazy" />
            {" "}
            <img className="dy__view" src="https://images.unsplash.com/photo-1785809687970-d9f4478e8c1c?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Nnx8bG9uZyUyMHRhYmxlJTIwZGlubmVyJTIwb3V0ZG9vciUyMGl0YWx5fGVufDF8MHx8fDE3OTEzNjU4ODB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=820&q=60" alt="People dining at tables in a narrow stone street at dusk" width="1600" height="1063" loading="lazy" />
          </div>
        </div>
        <div className="dy__copy">
          <h2 className="m-text-2" id="day-title">A day on the line</h2>
          <ol className="dy__steps" data-8b-items=":scope > .dy__step">
            <li className="dy__step">
              <p className="m-text-5 dy__time">
                <time>07:52</time>
              </p>
              <h3 className="m-text-5">Platform three</h3>
              <p className="m-text">Coffee standing at the station bar, then the regional train out of Santa Maria Novella. Seats facing each other, the hills in the window, your host reading out the stops.</p>
              {" "}
              <span className="dy__rule" aria-hidden="true" />
            </li>
            <li className="dy__step">
              <p className="m-text-5 dy__time">
                <time>10:00</time>
              </p>
              <h3 className="m-text-5">Inside the studio</h3>
              <p className="m-text">Three hours at the bench with your hands on the material, one hour of questions, then lunch at the long table under the pergola.</p>
              {" "}
              <span className="dy__rule" aria-hidden="true" />
            </li>
            <li className="dy__step">
              <p className="m-text-5 dy__time">
                <time>20:30</time>
              </p>
              <h3 className="m-text-5">The town at dinner</h3>
              <p className="m-text">A trattoria your host has known for twenty years, a walk back through the lanes, and nobody has to drive.</p>
              {" "}
              <span className="dy__rule" aria-hidden="true" />
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
