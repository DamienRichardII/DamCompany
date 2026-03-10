"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";

import Header from "../Header";
import PreFooterCTA from "../sections/PreFooterCTA";
import Footer from "../Footer";

// Page /projets — structure calquée sur le modèle (titre + filtres + grille)
const PROJECTS = [
  {
    slug: "icp",
    title: "ICP",
    desc: "Site internet — Media Basket / Culture",
    kind: "Site internet",
    year: "2025",
    tags: ["site internet", "culture"],
    cover: "/projects/icp.png",
    poster: "/projects/icp-poster.webp",
  },
  {
    slug: "fly-future-champions",
    title: "Fly Future Champions",
    desc: "Site internet — Association sportive",
    kind: "Site internet",
    year: "2025",
    tags: ["site internet", "sport"],
    cover: "/projects/fly-future-champions.png",
    url: "https://fly-association.vercel.app/",
  },
  {
    slug: "nad-motivation",
    comingSoon: true,
    title: "NAD Motivation",
    desc: "Site internet — Coach & motivation",
    kind: "Site internet",
    year: "2025",
    tags: ["site internet", "bien-etre"],
    cover: "/projects/nad-motivation.png",
    url: "https://nad-motivation.vercel.app/",
  },
  {
    slug: "talia-concept",
    comingSoon: true,
    title: "Talia Concept",
    desc: "Site internet — Concept créatif",
    kind: "Site internet",
    year: "2025",
    tags: ["site internet", "beaute"],
    cover: "/projects/talia-concept.png",
    url: "https://talia-concept-60.vercel.app/",
  },
  {
    slug: "u-barber",
    comingSoon: true,
    title: "U-Barber",
    desc: "Application mobile — Barbershop",
    kind: "Application mobile",
    year: "2025",
    tags: ["site internet", "beaute"],
    cover: "/projects/u-barber.png",
    url: "https://u-barber-website.vercel.app/",
  },
  {
    slug: "divan-grill",
    title: "Divan Grill",
    desc: "Site internet — Restaurant & grill",
    kind: "Site internet",
    year: "2025",
    tags: ["site internet", "restauration"],
    cover: "/projects/divan-grill.png",
    url: "https://divan-grill.vercel.app/",
  },
  {
    slug: "onexone-arena",
    title: "One x One Arena",
    desc: "Site internet — Tournoi de 1 contre 1 basket",
    kind: "Site internet",
    year: "2025",
    tags: ["site internet", "culture"],
    cover: "/projects/onexone-arena.png",
    url: "https://onexonearena.fr/",
  },
  {
    slug: "ma1",
    title: "MA1",
    desc: "IA — Assistant de la route",
    kind: "IA",
    year: "2024",
    tags: ["ia", "data"],
    cover: "/projects/ma1.png",
  },
  {
    slug: "peaceofmind",
    title: "Peace of Mind Institut",
    desc: "Site internet — Institut soins réparateur",
    kind: "Site internet",
    year: "2025",
    tags: ["site internet", "bien-etre"],
    cover: "/projects/peaceofmind.png",
  },
  {
    slug: "amel-event-paris",
    comingSoon: true,
    title: "AmelEventParis",
    desc: "Site internet — Agence événementiel mariage",
    kind: "Site internet",
    year: "2025",
    tags: ["site internet", "evenementiel"],
    cover: "/projects/amel-event-paris.png",
  },
  {
    slug: "amely-paris",
    comingSoon: true,
    title: "Amely Paris",
    desc: "Site internet — Brunch / mariage / événement",
    kind: "Site internet",
    year: "2025",
    tags: ["site internet", "evenementiel"],
    cover: "/projects/amely-paris.webp",
  },
  {
    slug: "kingbrel",
    comingSoon: true,
    title: "Kingbrel",
    desc: "Site internet — Salon de coiffure",
    kind: "Site internet",
    year: "2025",
    tags: ["site internet", "culture"],
    cover: "/projects/kingbrel.png",
    url: "https://kingbrel.com/",
  },
  {
    slug: "damcompany-portfolio",
    title: "DamCompany",
    desc: "Portfolio — Agence Tech DamCompany",
    kind: "Portfolio",
    year: "2025",
    tags: ["portfolio"],
    cover: "/projects/damcompany-portfolio.webp",
  },
];

const FILTERS = [
  { id: "all", label: "Tous" },
  { id: "site internet", label: "Site internet" },
  { id: "application mobile", label: "Application mobile" },
  { id: "ia", label: "IA" },
  { id: "portfolio", label: "Portfolio" },
  { id: "sport", label: "Sport" },
  { id: "evenementiel", label: "Évènementiel" },
  { id: "bien-etre", label: "Bien‑être" },
  { id: "culture", label: "Culture" },
  { id: "beaute", label: "Beauté" },
  { id: "restauration", label: "Restauration" },
];

function useReveal(ref, threshold = 0.14) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) el.classList.add("is-visible");
        });
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
}

export default function ProjetsPage() {
  const [active, setActive] = useState("all");
  const rootRef = useRef(null);

  useReveal(rootRef, 0.12);

  const visible = useMemo(() => {
    if (active === "all") return PROJECTS;
    // filtre = tag OR type (site internet / ia)
    return PROJECTS.filter((p) => {
      const kind = p.kind.toLowerCase();
      return kind === active || p.tags.includes(active);
    });
  }, [active]);

  return (
    <>
      <Header />

      <main style={{ paddingTop: 110, paddingBottom: 0 }}>
        <section ref={rootRef} className="portfolioScene" aria-label="Mes projets">
          <div className="container">
            <div className="sectionRule" style={{ marginTop: 8 }}>
              <span className="sectionNo">03</span>
              <span className="sectionMid">// PROJETS</span>
              <span className="sectionYear">2025</span>
            </div>

            <h1 className="portfolioTitle">Mes Projets</h1>

            <div className="filtersRow" aria-label="Filtres projets">
              {FILTERS.map((f) => {
                const isOn = active === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    className={`filterChip ${isOn ? "is-active" : ""}`}
                    onClick={() => setActive(f.id)}
                    aria-pressed={isOn}
                  >
                    {f.label}
                  </button>
                );
              })}
            </div>

            <div className="portfolioGrid" role="list">
              {visible.map((p, idx) => (
                <a
                  key={p.slug}
                  className="portfolioCard"
                  role="listitem"
                  href={`/projets/${p.slug}`}
                  aria-label={`${p.title} — ${p.desc}`}
                  style={{ "--d": `${0.06 + idx * 0.06}s` }}
                >
                  <div className="portfolioMedia" style={{ position: "relative" }}>
                    {p.comingSoon && (
                      <div style={{
                        position: "absolute", inset: 0, zIndex: 10,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        background: "rgba(20,20,20,0.52)", backdropFilter: "blur(5px)",
                        borderRadius: 14,
                      }}>
                        <span style={{
                          color: "#f5f0e8", fontSize: "0.85rem", fontWeight: 700,
                          letterSpacing: "0.15em", textTransform: "uppercase",
                          border: "1.5px solid #f5f0e8", padding: "7px 22px", borderRadius: 999,
                        }}>À venir</span>
                      </div>
                    )}
                    {p.cover.endsWith(".mp4") ? (
                      <video
                        className="portfolioVideo"
                        src={p.cover}
                        poster={p.poster}
                        autoPlay
                        muted
                        loop
                        playsInline
                        preload="metadata"
                      />
                    ) : (
                      <Image
                        src={p.cover}
                        alt={`Aperçu ${p.title}`}
                        fill
                        sizes="(max-width: 900px) 100vw, 520px"
                        className="portfolioImg"
                        priority={idx < 2}
                      />
                    )}
                  </div>
                  <div className="portfolioMeta">
                    <div className="portfolioTop">
                      <span className="projectKind">{p.kind}</span>
                      <span className="portfolioYear">{p.year}</span>
                    </div>
                    <div className="portfolioName">{p.title}</div>
                    <div className="portfolioDesc">{p.desc}</div>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        <PreFooterCTA />
        <Footer />
      </main>
    </>
  );
}
