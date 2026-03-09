import Image from 'next/image';
import Header from './Header';
import IntroSection from './sections/IntroSection';
import ServicesSection from './sections/ServicesSection';
import ProjectsSection from './sections/ProjectsSection';
import PreFooterCTA from './sections/PreFooterCTA';
import Footer from './Footer';

export default function Home() {
  return (
    <>
      <Header />

      <main className="hero">
        <div className="container">
          <section className="heroCard">
            <div className="pill">
              <span className="bullet" aria-hidden="true"></span>
              Des sites web professionnels, des applications mobiles et des IA
            </div>

            {/* 2 interlignes au-dessus et au-dessous du logo */}
            <div className="heroLogoWrap">
              <Image
                src="/brand/logo.png"
                alt="DamCompany"
                width={1100}
                height={520}
                className="heroLogo"
                priority
              />
            </div>

            <h1 className="tagline">
              Boostez vos <span className="accent">performances</span>.
            </h1>

            <p className="subline">MACHINE LEARNING / DATA ANALYTICS / FULL‑STACK</p>

            <div className="ctaRow">
              <a className="cta primary" href="/projets">
                Mon portfolio
                <span className="arrow" aria-hidden="true">→</span>
              </a>
              <a className="cta" href="/contact">
                Prenons contact !
                <span className="arrow" aria-hidden="true">→</span>
              </a>
            </div>

            <div className="stats" aria-label="Chiffres clés">
              <div className="stat">
                <div className="n">13</div>
                <div className="l">sites web livrés</div>
              </div>
              <div className="stat">
                <div className="n">3</div>
                <div className="l">IA créées</div>
              </div>
              <div className="stat">
                <div className="n">2</div>
                <div className="l">apps publiées</div>
              </div>
            </div>
          </section>
        </div>
      </main>

      <IntroSection />

      <ServicesSection />

      <ProjectsSection />

      <PreFooterCTA />

      <Footer />
    </>
  );
}
