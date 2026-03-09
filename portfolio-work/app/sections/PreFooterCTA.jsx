'use client';

import { useEffect, useRef } from 'react';

export default function PreFooterCTA() {
  const rootRef = useRef(null);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) el.classList.add('is-visible');
        });
      },
      { threshold: 0.2 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={rootRef} className="preFooterScene" aria-label="Appel à action">
      <div className="container">
        <h2 className="preFooterTitle">
          Prêt à <span className="preFooterAccent">booster</span> vos performances ?
        </h2>
        <p className="preFooterText">
          Collaborons ensemble pour créer des solutions utiles, performantes et prêtes à scaler.
        </p>

        <a className="preFooterCta" href="/contact">
          Travaillons ensemble
          <span className="preFooterArrow" aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
