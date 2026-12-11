/** private: a photo of a long table with a crossed paper band and ribbon offering a private line (animation: scene:private) */
export default function Private() {
  return (
    <section id="private" data-8b-section="private" aria-labelledby="private-title">
      <div className="pv__stage">
        <figure className="pv__photo">
          <img src="https://images.unsplash.com/photo-1681407980086-971a5defe219?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8Mnx8bG9uZyUyMHRhYmxlJTIwZGlubmVyJTIwb3V0ZG9vciUyMGl0YWx5fGVufDF8MHx8fDE3OTEzNjU4ODB8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=1600&q=60" alt="A long outdoor table set with glasses for a large group" width="1600" height="1067" loading="lazy" />
        </figure>
        <div className="pv__ribbon" aria-hidden="true" />
        <div className="pv__band">
          <div className="pv__inner">
            <h2 className="m-text-2" id="private-title">Hire the whole carriage</h2>
            <div className="pv__side">
              <p className="m-text">A family birthday, a team, a choir on tour: any line on dates you choose, for eight to twenty people, with the same hosts and makers.</p>
              {" "}
              <a className="m-btn-2" href="#contact">
                <span className="m-btn__label" data-label="Plan a private line">Plan a private line</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
