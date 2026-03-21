import Header from "../../Header";
import PreFooterCTA from "../../sections/PreFooterCTA";
import Footer from "../../Footer";
import Image from "next/image";

const DATA = {
  icp: {
    title: "ICP",
    subtitle: "Media Basket / Culture",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/icp-teaser.mp4",
    poster: "/projects/icp-poster.webp",
  },
  "fly-future-champions": {
    title: "Fly Future Champions",
    subtitle: "Association sportive",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/fly-future-champions.png",
    url: "https://fly-association.vercel.app/",
  },
  "nad-motivation": {
    title: "NAD Motivation",
    subtitle: "Coach & motivation",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/nad-motivation.png",
    url: "https://nad-motivation.vercel.app/",
  },
  "talia-concept": {
    title: "Talia Concept",
    subtitle: "Concept créatif",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/talia-concept.png",
    url: "https://talia-concept-60.vercel.app/",
  },
  "u-barber": {
    title: "U-Barber",
    subtitle: "Barbershop",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/u-barber.png",
    url: "https://u-barber-website.vercel.app/",
  },
  "divan-grill": {
    title: "Divan Grill",
    subtitle: "Restaurant & grill",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/divan-grill.png",
    url: "https://divan-grill.vercel.app/",
  },
  "onexone-arena": {
    title: "1v1 Arena",
    subtitle: "Plateforme gaming & esport",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/onexone-arena.png",
    url: "https://onexonearena.fr/",
  },
  ma1: {
    title: "MA1",
    subtitle: "IA pour apprentis conducteur",
    kind: "IA",
    year: "2024",
    cover: "/projects/ma1.png",
  },
  peaceofmind: {
    title: "Peace of Mind Institut",
    subtitle: "Institut soins réparateur",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/peaceofmind.png",
  },
  "amel-event-paris": {
    title: "AmelEventParis",
    subtitle: "Agence événementiel mariage",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/amel-event-paris.png",
  },
  "amely-paris": {
    title: "Amely Paris",
    subtitle: "Brunch / mariage / événement",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/amely-paris.webp",
  },
  kingbrel: {
    title: "Kingbrel",
    subtitle: "Artiste musical",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/kingbrel.png",
    url: "https://kingbrel.com/",
  },
  "damcompany-portfolio": {
    title: "DamCompany",
    subtitle: "Portfolio de l'agence Tech DamCompany",
    kind: "Portfolio",
    year: "2025",
    cover: "/projects/damcompany-portfolio.webp",
  },
};

export default function ProjetDetail({ params }) {
  const p = DATA[params.slug];

  return (
    <>
      <Header />
      <main style={{ paddingTop: 110 }}>
        <section className="detailScene">
          <div className="container">
            <div className="sectionRule" style={{ marginTop: 8 }}>
              <span className="sectionNo">03</span>
              <span className="sectionMid">// PROJET</span>
              <span className="sectionYear">{p ? p.year : "2025"}</span>
            </div>

            <a className="backLink" href="/projets">← Retour aux projets</a>

            {!p ? (
              <div style={{ padding: "30px 0" }}>
                <h1 className="detailTitle">Projet introuvable</h1>
                <p className="detailLead">Ce projet n’existe pas encore dans le portfolio.</p>
              </div>
            ) : (
              <div className="detailGrid">
                <div className="detailLeft">
                  <h1 className="detailTitle">{p.title}</h1>
                  <p className="detailLead">{p.kind} — {p.subtitle}</p>

                  <div className="detailChips">
                    <span className="projectKind">{p.kind}</span>
                    <span className="detailChip">{p.year}</span>
                  </div>

                  <p className="detailText">
                    Détails complets (objectifs, stack, résultats, captures) : à compléter.
                    Cette page est prête pour recevoir les contenus et liens (site, repo, démo, etc.).
                  </p>

                  {p.url && (
                    <a
                      href={p.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="cta primary"
                      style={{ display: "inline-flex", alignItems: "center", gap: 8, marginTop: 24 }}
                    >
                      Voir le site
                      <span aria-hidden="true">↗</span>
                    </a>
                  )}
                </div>

                <div className="detailRight">
                  <div className="detailMedia">
                    {p.cover.endsWith(".mp4") ? (
                      <video
                        className="detailVideo"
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
                        alt={p.title}
                        fill
                        sizes="(max-width: 900px) 100vw, 800px"
                        className="detailImg"
                        priority
                      />
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </section>

        <PreFooterCTA />
        <Footer />
      </main>
    </>
  );
}
