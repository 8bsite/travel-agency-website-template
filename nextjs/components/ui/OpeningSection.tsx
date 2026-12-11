'use client';

import { useEffect, useRef, useState, type ComponentProps } from 'react';

/** The opening <section>: is-view-off while it is off screen and is-band-off while its sleeper band is, for the CSS that pauses the loops. */
export default function OpeningSection(props: ComponentProps<'section'>) {
  const ref = useRef<HTMLElement>(null);
  const [viewOff, setViewOff] = useState(false);
  const [bandOff, setBandOff] = useState(false);
  useEffect(() => {
    const section = ref.current;
    const band = section?.querySelector('.op__band');
    if (!section || !band || !('IntersectionObserver' in window)) return;
    const view = new IntersectionObserver(([entry]) => { if (entry) setViewOff(!entry.isIntersecting); });
    const bandWatch = new IntersectionObserver(([entry]) => { if (entry) setBandOff(!entry.isIntersecting); });
    view.observe(section);
    bandWatch.observe(band);
    return () => { view.disconnect(); bandWatch.disconnect(); };
  }, []);
  // Once a class was added, the original leaves an empty class attribute behind when it is removed.
  const [touched, setTouched] = useState(false);
  useEffect(() => { if (viewOff || bandOff) setTouched(true); }, [viewOff, bandOff]);
  const className = [viewOff && 'is-view-off', bandOff && 'is-band-off'].filter(Boolean).join(' ') || (touched ? '' : undefined);
  return <section ref={ref} {...props} className={className} />;
}
