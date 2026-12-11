'use client';

import { useState, type FormEvent } from 'react';

const SENT = 'Thank you. We will write back within one working day.';

/**
 * The enquiry form. It only checks the fields and shows a line: nothing is sent anywhere yet.
 * To receive messages, post `new FormData(form)` to your endpoint (Formspree, a route handler on a server build,
 * your own API) inside submit(), or remove the form.
 */
export default function ContactForm() {
  const [status, setStatus] = useState('');
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.checkValidity()) { form.reportValidity(); return; }
    setStatus(SENT);
    form.reset();
  };
  return (
    <form data-8b-placeholder="form" className="m-surface ct__form" action="#" method="post" onSubmit={submit}>
      <div className="m-surface__body">
        <h3 className="m-text-5">Enquiry</h3>
        {" "}
        <label className="m-field">
          <span className="m-text-3">Name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-text-3">Email</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        {" "}
        <label className="m-field">
          <span className="m-text-3">Line</span>
          <select name="line">
            <option>The Tuscan Line</option>
            <option>The Umbrian Line</option>
            <option>The Riviera Line</option>
            <option>The Langhe Line</option>
            <option>A private line</option>
          </select>
        </label>
        {" "}
        <label className="m-field">
          <span className="m-text-3">Month</span>
          <select name="month">
            <option>April</option>
            <option>May</option>
            <option>June</option>
            <option>September</option>
            <option>October</option>
          </select>
        </label>
        {" "}
        <label className="m-field ct__wide">
          <span className="m-text-3">Travellers</span>
          <input name="travellers" type="number" min="1" max="20" defaultValue="2" />
        </label>
        {" "}
        <label className="m-field ct__wide">
          <span className="m-text-3">Anything we should know</span>
          <textarea name="message" rows={4} />
        </label>
        {" "}
        <div className="ct__send ct__wide">
          <button className="m-btn-2" type="submit">
            <span className="m-btn__label" data-label="Send the enquiry">Send the enquiry</span>
          </button>
          {" "}
          <p className="m-text ct__status" role="status" data-sent={SENT}>{status}</p>
        </div>
      </div>
    </form>
  );
}
