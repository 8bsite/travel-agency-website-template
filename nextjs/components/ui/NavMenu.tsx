'use client';

import { Fragment, useEffect, useRef, useState } from 'react';

const LINKS = [
  { href: '#route', label: 'Stops' },
  { href: '#journeys', label: 'Lines' },
  { href: '#hosts', label: 'Hosts' },
  { href: '#day', label: 'A day' },
  { href: '#departures', label: 'Departures' },
  { href: '#faq', label: 'Questions' }
];

/** navigation: fixed bar with a menu panel; hides on scroll down and shows on scroll up or focus */
export default function NavMenu() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  // Once the class was added, the original leaves an empty class attribute behind when it is removed.
  const [touched, setTouched] = useState(false);
  useEffect(() => { if (hidden) setTouched(true); }, [hidden]);
  const openRef = useRef(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  const change = (value: boolean) => {
    openRef.current = value;
    setOpen(value);
    if (value) window.motionKit?.wheel?.stop();
    else window.motionKit?.wheel?.start();
  };

  // Opening moves focus to the Close button, once the panel is no longer hidden.
  useEffect(() => {
    if (open) closeButton.current?.focus();
  }, [open]);

  // Escape closes the open panel.
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') { change(false); menuButton.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  // The bar hides after scrolling down 24px and returns on scrolling up or near the top.
  useEffect(() => {
    let last = window.scrollY;
    let travel = 0;
    const onScroll = () => {
      const y = window.scrollY;
      const delta = y - last;
      last = y;
      if (Math.sign(delta) !== Math.sign(travel)) travel = 0;
      travel += delta;
      if (y < 120 || travel < -24) setHidden(false);
      else if (travel > 24 && !openRef.current) setHidden(true);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header id="nav" data-8b-section="navigation" className={hidden ? 'is-hidden' : touched ? '' : undefined} onFocus={() => setHidden(false)}>
      <nav className="nav__bar" aria-label="Main">
        <a className="nav__brand" href="#opening" aria-label="Binario Tre, back to the top">
          <span className="nav__badge" aria-hidden="true">3</span>
          <span>Binario Tre</span>
        </a>
        {" "}
        <div className="nav__links">
          {LINKS.map((link, index) => (
            <Fragment key={link.href}>
              {index > 0 && " "}
              <a className="m-link" href={link.href}>{link.label}</a>
            </Fragment>
          ))}
        </div>
        {" "}
        <a className="m-btn nav__cta" href="#contact">
          <span className="m-btn__label" data-label="Ask for a seat">Ask for a seat</span>
        </a>
        {" "}
        <button className="m-btn nav__menu" type="button" aria-expanded={open} aria-controls="nav-panel" ref={menuButton} onClick={() => change(true)}>
          <span className="m-btn__label" data-label="Menu">Menu</span>
        </button>
      </nav>
      <div className="nav__panel" id="nav-panel" hidden={!open} onClick={event => { if ((event.target as HTMLElement).closest('a')) change(false); }}>
        <button className="m-btn nav__close" type="button" ref={closeButton} onClick={() => { change(false); menuButton.current?.focus(); }}>
          <span className="m-btn__label" data-label="Close">Close</span>
        </button>
        {" "}
        {LINKS.map(link => (
          <Fragment key={link.href}>
            <a href={link.href}>{link.label}</a>
            {" "}
          </Fragment>
        ))}
        <a href="#contact">Contact</a>
      </div>
    </header>
  );
}
