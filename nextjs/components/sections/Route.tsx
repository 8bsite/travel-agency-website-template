/** route: a rail with a marker that travels past three stops, each stop opening from behind slats (animation: scene:route) */
export default function Route() {
  return (
    <section id="route" data-8b-section="route" aria-labelledby="route-title">
      <div className="rt__head">
        <h2 className="m-text-2" id="route-title">The Tuscan line</h2>
        <p className="m-text-4">Florence to Prato, Carrara and San Miniato, and back to Florence. Each stop opens when the train gets there.</p>
      </div>
      <div className="rt__track">
        <div className="rt__line" aria-hidden="true">
          <span className="rt__rail" />
          <span className="rt__done" />
          <span className="rt__marker" />
        </div>
        <ol className="rt__stops" data-8b-items=":scope > .rt__stop">
          <li className="rt__stop">
            <figure className="rt__photo">
              <img src="https://images.unsplash.com/photo-1632932580949-3182167aaebb?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NXx8d29vbCUyMGZhYnJpYyUyMGxvb218ZW58MXwwfHx8MTc5MTM2NTg1MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60" alt="Bales of spun wool stacked on an old wooden cart in a mill" width="1600" height="1067" loading="lazy" />
            </figure>
            <p className="m-text-3 rt__when">Stop 1 · Monday 09:41</p>
            <h3 className="m-text-5">Prato</h3>
            <p className="m-text">The wool mill. Old coats have been carded and re-spun here since 1890; Elena opens the carding room and an archive of forty thousand swatches kept in shoe boxes.</p>
          </li>
          <li className="rt__stop">
            <figure className="rt__photo">
              <img src="https://images.unsplash.com/photo-1772543983082-a8a8051ab612?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8bWFyYmxlJTIwYmxvY2tzJTIwcXVhcnJ5fGVufDF8MHx8fDE3OTEzNjU4NTN8MA&ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60" alt="A white marble quarry cut into terraces, machines working on the floor" width="1600" height="1068" loading="lazy" />
            </figure>
            <p className="m-text-3 rt__when">Stop 2 · Tuesday 14:20</p>
            <h3 className="m-text-5">Carrara</h3>
            <p className="m-text">The quarry and the bench. Up to the Colonnata faces by jeep, then down to Marco's studio, where you rough out a small block of your own.</p>
          </li>
          <li className="rt__stop">
            <figure className="rt__photo">
              <img src="https://images.unsplash.com/photo-1650274962056-d05ef8d11262?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8M3x8aGlsbCUyMHRvd24lMjB0dXNjYW55JTIwZXZlbmluZ3xlbnwxfDB8fHwxNzkxMzY1ODgxfDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=580&q=60" alt="A hill town of towers in golden evening haze above vineyards" width="1600" height="1067" loading="lazy" />
            </figure>
            <p className="m-text-3 rt__when">Stop 3 · Thursday 10:05</p>
            <h3 className="m-text-5">San Miniato</h3>
            <p className="m-text">The leather bench. Giulia makes twenty pairs of shoes a year; you trace, cut and edge a card wallet that goes home in your pocket.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}
