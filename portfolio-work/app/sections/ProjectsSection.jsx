'use client';

import { useEffect, useRef } from 'react';
import Image from 'next/image';

const PROJECTS = [
  { slug: 'fly-future-champions', title: 'Fly Future Champions', meta: 'Site web — 2025', kind: 'Site internet', cover: '/projects/fly-future-champions.png' },
  { slug: 'divan-grill', title: 'Divan Grill', meta: 'Site web — 2025', kind: 'Site internet', cover: '/projects/divan-grill.png' },
  { slug: 'u-barber', title: 'U-Barber', meta: 'Site web — 2025', kind: 'Site internet', cover: '/projects/u-barber.png' },
  { slug: 'ma1', title: 'MA1', meta: 'IA — 2024', kind: 'IA', cover: '/projects/ma1.png' },
];

export default function ProjectsSection() {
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
      { threshold: 0.18 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={rootRef} className="projectsScene" aria-label="Projets">
      <div className="container">
        <div className="sectionRule">
          <span className="sectionNo">03</span>
          <span className="sectionMid">// PROJETS</span>
          <span className="sectionYear">2025</span>
        </div>

        <h2 className="projectsTitle">Mes projets récents</h2>
        <p className="projectsLead">
          IA, sites web et produits digitaux — sélection de réalisations.
        </p>

        <div className="projectsGrid" role="list">
          {PROJECTS.map((p) => (
            <a key={p.slug} className="projectCard" href="/projets" role="listitem" aria-label={p.title}>
              <div className="projectMedia">
                <Image src={p.cover} alt={`Aperçu ${p.title}`} fill sizes="(max-width: 900px) 100vw, 520px" className="projectImg" />
              </div>
              <div className="projectMeta">
                <div className="projectTop">
                  <span className="projectKind">{p.kind}</span>
                  <span className="projectYear">{p.meta}</span>
                </div>
                <div className="projectName">{p.title}</div>
              </div>
            </a>
          ))}
        </div>

        <div className="projectsCtaRow">
          <a className="cta primary" href="/projets">
            Mon portfolio
            <span className="arrow" aria-hidden="true">→</span>
          </a>
        </div>
      </div>
    </section>
  );
}
