'use client';

import { useEffect, useMemo, useRef, useState } from 'react';

const SERVICES = [
  {
    id: 'ai-automation',
    no: 'I',
    title: 'Stratégie IA & Automatisation',
    bullets: [
      "Conseil en adoption de l’IA (outils adaptés aux besoins business)",
      'Automatisation des processus (RPA) pour gagner en efficacité',
      'Création et maintenance de chatbots intelligents',
      'Automatisation marketing (email, SMS, push)',
    ],
  },
  {
    id: 'data-insights',
    no: 'II',
    title: 'Analyse de données & Insights',
    bullets: [
      'Data analytics avancé',
      'Tableaux de bord personnalisés',
      'Segmentation comportementale',
      'Prévision & modélisation avec IA',
    ],
  },
  {
    id: 'web-strategy',
    no: 'III',
    title: 'Stratégie & Développement Web',
    bullets: [
      'Sites web performants & accessibles (WCAG)',
      'Architecture headless / JAMstack',
      'PWA (Progressive Web Apps)',
      'Optimisation Core Web Vitals',
    ],
  },
  {
    id: 'mobile-exp',
    no: 'IV',
    title: 'Applications Mobiles & Expériences',
    bullets: [
      'Développement mobile natif & cross‑platform',
      'Intégration AR/VR (expériences immersives)',
      'Fonctionnalités IA intégrées (voix, personnalisation)',
    ],
  },
  {
    id: 'ux-ui',
    no: 'V',
    title: 'Expériences Utilisateurs Avancées (UX/UI)',
    bullets: [
      'Design centré utilisateur',
      'Tests utilisateurs & research UX',
      'Optimisation conversion & parcours clients',
      'Micro‑interactions intelligentes',
    ],
  },
  {
    id: 'cyber',
    no: 'VI',
    title: 'Cybersécurité & Confiance',
    bullets: [
      'Audit de sécurité digitale',
      'Sécurisation des données clients',
      'Conformité (RGPD, e‑Privacy)',
      'Protection contre fraudes & bots malveillants',
    ],
  },
  {
    id: 'crm',
    no: 'VII',
    title: 'CRM & Customer Success',
    bullets: [
      'Implémentation & optimisation de CRM',
      'Stratégies de fidélisation data‑driven',
      'Automatisation des parcours clients',
      'Customer Lifetime Value (CLV) tracking',
    ],
  },
  {
    id: 'transformation',
    no: 'VIII',
    title: 'Conseil Métier & Transformation Digitale',
    bullets: [
      'Roadmaps de transformation digitale',
      'Formation interne & accompagnement à l’adoption tech',
      'Veille & stratégie d’innovation continue',
    ],
  },
  {
    id: 'api',
    no: 'IX',
    title: 'Intégrations & API',
    bullets: [
      'Développement & maintenance d’API',
      'Connecteurs no‑code / low‑code',
      'Synchronisation de systèmes (ERP, CRM, martech)',
    ],
  },
];

/**
 * Section Services : même logique de reveal en cascade que la section précédente,
 * avec une présentation premium et des cartes accordéon.
 * Les visuels par service seront ajoutés plus tard (1 visuel par service).
 */
export default function ServicesSection() {
  const rootRef = useRef(null);
  const [openId, setOpenId] = useState('ai-automation');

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

  const items = useMemo(() => SERVICES, []);

  return (
    <section ref={rootRef} className="servicesScene" aria-label="Services">
      <div className="container">
        <div className="sectionRule" aria-hidden="true">
          <span className="ruleNo">02</span>
          <span className="ruleMid">// SERVICES</span>
          <span className="ruleYear">2025</span>
        </div>

        <div className="servicesGrid">
          <div className="servicesLeft">
            <p className="servicesKicker">CE QUE JE FAIS</p>
            <h3 className="servicesTitle">Des services premium, pensés pour scaler.</h3>
            <p className="servicesDesc">
              Du prototype au déploiement, DamCompany conçoit des expériences web & mobile performantes,
              et des solutions IA utiles — mesurables, maintenables, et prêtes à grandir.
            </p>

            
          </div>

          <div className="servicesRight">
            <div className="servicesList" role="list">
              {items.map((s, idx) => {
                const isOpen = openId === s.id;
                return (
                  <div
                    key={s.id}
                    className={`serviceCard ${isOpen ? 'open' : ''}`}
                    role="listitem"
                    style={{ ['--d']: `${0.08 + idx * 0.05}s` }}
                  >
                    <button
                      className="serviceHead"
                      type="button"
                      onClick={() => setOpenId(isOpen ? '' : s.id)}
                      aria-expanded={isOpen}
                    >
                      <div className="serviceMeta">
                        <span className="serviceNo">{s.no}</span>
                        <span className="serviceName">{s.title}</span>
                      </div>
                      <span className="serviceChevron" aria-hidden="true">▾</span>
                    </button>

                    <div className="serviceBody" aria-hidden={!isOpen}>
                      <div className="serviceBodyInner">
                        <ul className="serviceBullets">
                          {s.bullets.map((b) => (
                            <li key={b}>{b}</li>
                          ))}
                        </ul>

                        
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
