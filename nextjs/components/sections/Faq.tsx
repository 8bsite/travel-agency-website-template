/** faq: six questions as native details in two columns under a heading */
export default function Faq() {
  return (
    <section id="faq" data-8b-section="faq" aria-labelledby="faq-title">
      <div className="fq__head">
        <h2 className="m-text-2" id="faq-title" data-8b-motion="glide">Before you book</h2>
        <p className="m-text-4">The questions people ask us on the phone, answered the way we answer them there.</p>
      </div>
      <div className="fq__list" data-8b-items=":scope > details">
        <details>
          <summary>
            <span className="m-text-5">How fit do I need to be?</span>
          </summary>
          <p className="m-text">Walks stay under five kilometres a day, mostly on cobbles and some steps. The Carrara quarry is reached by jeep.</p>
        </details>
        <details>
          <summary>
            <span className="m-text-5">What happens to my luggage?</span>
          </summary>
          <p className="m-text">One case each travels by van between hotels, so on the train you only carry a day bag.</p>
        </details>
        <details>
          <summary>
            <span className="m-text-5">Can I come on my own?</span>
          </summary>
          <p className="m-text">About half our travellers do. A single room costs €340 more and we never pair strangers.</p>
        </details>
        <details>
          <summary>
            <span className="m-text-5">What if a train is late or cancelled?</span>
          </summary>
          <p className="m-text">Your host rebooks on the spot. For strike days we keep a minibus and driver on call.</p>
        </details>
        <details>
          <summary>
            <span className="m-text-5">Are the studios step-free?</span>
          </summary>
          <p className="m-text">Two of the three on each line are. Call us before booking and we will tell you exactly what to expect.</p>
        </details>
        <details>
          <summary>
            <span className="m-text-5">How do I pay, and can I cancel?</span>
          </summary>
          <p className="m-text">A 20% deposit holds a seat and the rest is due sixty days before departure. Until then you can cancel for a full refund.</p>
        </details>
      </div>
    </section>
  );
}
