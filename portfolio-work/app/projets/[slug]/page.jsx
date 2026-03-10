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
    cover: "/projects/icp.png",
    url: "https://www.icanplayfr.com/",
    desc: "Bien plus qu'un média, ICP met en lumière les athlètes féminines et la culture multisports.",
  },
  "fly-future-champions": {
    title: "Fly Future Champions",
    subtitle: "Association sportive",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/fly-future-champions.png",
    url: "https://flyfuturechampions.com/",
    desc: "Les 2 axes Fly Future Champions : Services d'accompagnement / Conseils & développement.\nLes détections Fly Future Champions sont conçues pour révéler ton potentiel : évaluation, intensité, feedback et orientation.",
  },
  "nad-motivation": {
    title: "NAD Motivation",
    subtitle: "Coach & motivation",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/nad-motivation.png",
    desc: "Des services adaptés à vos besoins.\nChaque accompagnement est unique, personnalisé pour vous aider à atteindre vos objectifs.",
  },
  "talia-concept": {
    title: "Talia Concept",
    subtitle: "Concept créatif",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/talia-concept.png",
    desc: "Transformez votre intérieur avec un expert du sur-mesure. Un seul interlocuteur du début à la fin.",
    comingSoon: true,
  },
  "u-barber": {
    title: "U-Barber",
    subtitle: "Barbershop",
    kind: "Application mobile",
    year: "2025",
    cover: "/projects/u-barber.png",
    desc: "Informations à venir.",
  },
  "divan-grill": {
    title: "Divan Grill",
    subtitle: "Restaurant & grill",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/divan-grill.png",
    desc: "Chez Divan Grill, nous vous invitons à un voyage sensoriel au cœur de la Turquie. Chaque plat est préparé avec passion, dans le respect des recettes ancestrales transmises de génération en génération.\n\nNotre spécialité : les grillades cuites au feu de bois, révélant des saveurs incomparables. Du kebab délicat aux pides généreuses, en passant par nos mezzes raffinés — une expérience gastronomique à part entière.",
  },
  "onexone-arena": {
    title: "One x One Arena",
    subtitle: "Tournoi de 1 contre 1 basket",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/onexone-arena.png",
    url: "https://onexonearena.fr/",
    desc: "One x One Arena, la première ligue de 1 contre 1 à s'inspirer des sports de combats.",
  },
  ma1: {
    title: "MA1",
    subtitle: "IA pour apprentis conducteur",
    kind: "IA",
    year: "2024",
    cover: "/projects/ma1.png",
    desc: "Informations à venir.",
  },
  peaceofmind: {
    title: "Peace of Mind Institut",
    subtitle: "Institut soins réparateur",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/peaceofmind.png",
    url: "https://peaceofmindsignature.com/",
    desc: "Peace of Mind : l'art du sur-mesure. Des soins mixtes, précis et personnalisés.",
  },
  "amel-event-paris": {
    title: "AmelEventParis",
    subtitle: "Agence événementiel mariage",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/amel-event-paris.png",
    comingSoon: true,
  },
  "amely-paris": {
    title: "Amely Paris",
    subtitle: "Brunch / mariage / événement",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/amely-paris.webp",
    comingSoon: true,
  },
  kingbrel: {
    title: "Kingbrel",
    subtitle: "Salon de coiffure — Livry Gargan",
    kind: "Site internet",
    year: "2025",
    cover: "/projects/kingbrel.png",
    desc: "Salon de coiffure : Livry Gargan.",
    comingSoon: true,
  },
  "damcompany-portfolio": {
    title: "DamCompany",
    subtitle: "Portfolio de Damien-Richard Miyouna",
    kind: "Portfolio",
    year: "2025",
    cover: "/projects/damcompany-portfolio.webp",
    desc: "Portfolio de Damien-Richard Miyouna.",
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
                <p className="detailLead">Ce projet n'existe pas encore dans le portfolio.</p>
              </div>
            ) : (
              <div className="detailGrid">
                <div className="detailLeft">
                  <h1 className="detailTitle">{p.title}</h1>
                  <p className="detailLead">{p.kind} — {p.subtitle}</p>

                  <div className="detailChips">
                    <span className="projectKind">{p.kind}</span>
                    <span className="detailChip">{p.year}</span>
                    {p.comingSoon && (
                      <span style={{
                        background: "#1a1a1a",
                        color: "#f5f0e8",
                        fontSize: "0.7rem",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        padding: "4px 12px",
                        borderRadius: 999,
                        border: "1px solid #f5f0e8",
                      }}>
                        À venir
                      </span>
                    )}
                  </div>

                  {p.desc && !p.comingSoon && (
                    <p className="detailText" style={{ whiteSpace: "pre-line" }}>
                      {p.desc}
                    </p>
                  )}

                  {p.comingSoon && (
                    <p className="detailText" style={{ opacity: 0.5, fontStyle: "italic" }}>
                      Ce projet sera bientôt disponible.
                    </p>
                  )}

                  {p.url && !p.comingSoon && (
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
                  <div className="detailMedia" style={{ position: "relative" }}>
                    {p.comingSoon && (
                      <div style={{
                        position: "absolute",
                        inset: 0,
                        zIndex: 10,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        background: "rgba(20,20,20,0.55)",
                        backdropFilter: "blur(6px)",
                        borderRadius: 16,
                      }}>
                        <span style={{
                          color: "#f5f0e8",
                          fontSize: "1.1rem",
                          fontWeight: 700,
                          letterSpacing: "0.15em",
                          textTransform: "uppercase",
                          border: "1.5px solid #f5f0e8",
                          padding: "10px 28px",
                          borderRadius: 999,
                        }}>
                          À venir
                        </span>
                      </div>
                    )}
                    <Image
                      src={p.cover}
                      alt={p.title}
                      fill
                      sizes="(max-width: 900px) 100vw, 800px"
                      className="detailImg"
                      priority
                    />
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
