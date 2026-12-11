/** hosts: three hosts with a photo of their hands at work, name, role and a quote */
export default function Hosts() {
  return (
    <section id="hosts" data-8b-section="hosts" aria-labelledby="hosts-title">
      <div className="hs__head">
        <h2 className="m-text-2" id="hosts-title" data-8b-motion="glide">Who waits at each stop</h2>
        <p className="m-text-4">Not guides: people at work, who let twelve strangers into the room for a morning and keep working while they explain.</p>
      </div>
      <ul className="hs__list" data-8b-items=":scope > .hs__host">
        <li className="hs__host">
          <figure className="m-window hs__photo" data-8b-motion="window">
            <img src="https://images.unsplash.com/photo-1597371140946-cfd3dd5a76b9?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8d29vbCUyMGZhYnJpYyUyMGxvb218ZW58MXwwfHx8MTc5MTM2NTg1MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=790&q=60" alt="Hands guiding white warp threads at a wooden hand loom" width="1600" height="1040" loading="lazy" />
          </figure>
          <h3 className="m-text-5">Elena Mati</h3>
          <p className="m-text-3 hs__role">Mill archivist · Prato</p>
          <p className="m-text hs__quote">“Every swatch in here was cut from a coat somebody wore out. I can tell you whose.”</p>
        </li>
        <li className="hs__host">
          <figure className="m-window hs__photo" data-8b-motion="window">
            <img src="https://images.unsplash.com/photo-1694438058376-f7af2f661ac2?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8NHx8c3RvbmUlMjBjYXJ2aW5nJTIwY2hpc2VsJTIwaGFuZHN8ZW58MXwwfHx8MTc5MTM2ODU0MXww&ixlib=rb-4.1.0&auto=format&fit=crop&w=770&q=60" alt="Hands working a dark stone carving with a hand tool" width="1600" height="1067" loading="lazy" />
          </figure>
          <h3 className="m-text-5">Marco Bertozzi</h3>
          <p className="m-text-3 hs__role">Stone carver · Carrara</p>
          <p className="m-text hs__quote">“The block tells you where it wants to split. I just listen a little faster than most.”</p>
        </li>
        <li className="hs__host">
          <figure className="m-window hs__photo" data-8b-motion="window">
            <img src="https://images.unsplash.com/photo-1787005241178-c9006ea9610b?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8c2hvZW1ha2VyJTIwd29ya3Nob3AlMjBoYW5kc3xlbnwxfDB8fHwxNzkxMzY1ODU0fDA&ixlib=rb-4.1.0&auto=format&fit=crop&w=770&q=60" alt="A hand tracing a paper pattern onto brown leather with a pen" width="1600" height="1067" loading="lazy" />
          </figure>
          <h3 className="m-text-5">Giulia Ferro</h3>
          <p className="m-text-3 hs__role">Shoemaker · San Miniato</p>
          <p className="m-text hs__quote">“A pair takes me forty hours. You will see the first four, and they are the important ones.”</p>
        </li>
      </ul>
    </section>
  );
}
