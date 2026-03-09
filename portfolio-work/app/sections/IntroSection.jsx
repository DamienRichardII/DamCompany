'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

/**
 * Section "signature" juste sous le hero.
 * Objectif : reproduire le rythme/espacement + reveal du site modèle.
 */
export default function IntroSection() {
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
      { threshold: 0.22 }
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={rootRef} className="introScene" aria-label="Présentation">
      <div className="introInner">
        <div className="introKicker">DamCompany</div>

        <h2 className="introTitle" aria-label="Nom">
          <span className="introFirst">Damien‑Richard</span>{' '}
          <span className="introLast">Miyouna</span>
        </h2>

        <div className="introPortraitWrap" aria-hidden="false">
          <Image
            src="/me/portrait.jpg"
            alt="Portrait de Damien‑Richard Miyouna"
            width={900}
            height={900}
            className="introPortrait"
          />
        </div>

        <p className="introText">
          Ingénieur en machine learning, data analyst et développeur full‑stack.
          J’accompagne les marques, associations et entrepreneurs dans la création de produits digitaux performants.
          Du site web à l’application, jusqu’au modèle d’IA : je conçois, j’automatise et je déploie.
          Objectif : gagner du temps, mesurer l’impact et scaler.
        </p>
      </div>
    </section>
  );
}
