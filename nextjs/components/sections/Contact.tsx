import ContactForm from '@/components/ui/ContactForm';

/** contact: office details and an enquiry form with line, month and number of travellers */
export default function Contact() {
  return (
    <section id="contact" data-8b-section="contact" aria-labelledby="contact-title">
      <div className="ct__grid">
        <div className="ct__intro">
          <h2 className="m-text-2" id="contact-title" data-8b-motion="glide">Ask for a seat</h2>
          <p className="m-text-4">Tell us the line and the month. We answer within one working day with what is free.</p>
          <dl className="ct__office">
            <div>
              <dt className="m-text-3">Office</dt>
              <dd className="m-text">Via Esempio 1<br />50100 Firenze, Italy</dd>
            </div>
            <div>
              <dt className="m-text-3">Hours</dt>
              <dd className="m-text">Monday to Friday<br />9:30–18:00</dd>
            </div>
            <div>
              <dt className="m-text-3">Phone</dt>
              <dd className="m-text">
                <a data-8b-placeholder="phone" className="m-link" href="tel:+390550000000">+39 055 000 0000</a>
              </dd>
            </div>
            <div>
              <dt className="m-text-3">Email</dt>
              <dd className="m-text">
                <a data-8b-placeholder="email" className="m-link" href="mailto:posti@binario-tre.example">posti@binario-tre.example</a>
              </dd>
            </div>
          </dl>
          <figure className="m-window ct__photo" data-8b-motion="window">
            <img src="https://images.unsplash.com/photo-1708110874093-eae1241d1b74?ixid=M3w0Mzc5fDB8MXxzZWFyY2h8MXx8dmludGFnZSUyMHRyYWluJTIwY29tcGFydG1lbnR8ZW58MXwwfHx8MTc5MTM2NTg3OHww&ixlib=rb-4.1.0&auto=format&fit=crop&w=640&q=60" alt="The open door of an old train carriage looking down its empty aisle" width="1600" height="1065" loading="lazy" />
          </figure>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}
