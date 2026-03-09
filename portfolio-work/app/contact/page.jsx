'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import Header from '../Header';

function useReveal(ref, threshold = 0.2) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) el.classList.add('is-visible');
        });
      },
      { threshold }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [ref, threshold]);
}

export default function ContactPage() {
  const sceneRef = useRef(null);
  useReveal(sceneRef, 0.18);

  const email = 'Damien.miyouna@gmail.com';
  const links = useMemo(
    () => [
      { label: 'Instagram', value: '@dameflash.93', href: 'https://www.instagram.com/dameflash.93/' },
      { label: 'LinkedIn', value: 'Damien-Richard Miyouna', href: 'https://www.linkedin.com/in/damien-richard-miyouna-ii-133544180/' },
      { label: 'GitHub', value: 'DamienRichardII', href: 'https://github.com/DamienRichardII' },
    ],
    []
  );

  const [name, setName] = useState('');
  const [fromEmail, setFromEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  const mailtoHref = useMemo(() => {
    const subject = `Travaillons ensemble — ${name || 'DamCompany'}`;
    const body = [
      message?.trim() ? message.trim() : 'Bonjour Damien,',
      '',
      fromEmail ? `Mon email : ${fromEmail}` : '',
      name ? `Nom : ${name}` : '',
      '',
      '— Envoyé depuis le portfolio DamCompany',
    ]
      .filter(Boolean)
      .join('\n');
    return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }, [email, name, fromEmail, message]);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1200);
    } catch {
      // ignore
    }
  };

  return (
    <>
      <Header />
      <main className="contactMain">
        <section ref={sceneRef} className="contactScene" aria-label="Contact">
          <div className="container">
            <div className="sectionRule" aria-hidden="true">
              <span className="sectionNo">04</span>
              <span className="sectionMid">// CONTACT</span>
              <span className="sectionYear">2025</span>
            </div>

            <div className="contactGrid">
              <div className="contactLeft">
                <p className="contactKicker">Prendre contact</p>
                <h1 className="contactTitle">
                  Parlons de votre projet, <span className="contactAccent">simplement</span>.
                </h1>
                <p className="contactLead">
                  Site web, application mobile ou IA : je vous accompagne de l’idée au déploiement.
                  Envoyez-moi un message et je reviens vers vous rapidement.
                </p>

                <div className="contactPrimary">
                  <a className="contactMail" href={`mailto:${email}`}>
                    {email}
                  </a>
                  <button className="contactCopy" type="button" onClick={onCopy}>
                    {copied ? 'Copié ✓' : 'Copier'}
                  </button>
                </div>
              </div>

              <aside className="contactRight" aria-label="Réseaux">
                <div className="contactCard">
                  <div className="contactCardLabel">Réseaux</div>
                  <div className="contactCardLinks">
                    {links.map((l) => (
                      <a key={l.label} className="contactLink" href={l.href} target="_blank" rel="noreferrer">
                        <span className="contactLinkName">{l.label}</span>
                        <span className="contactLinkValue">{l.value}</span>
                        <span className="contactLinkArrow" aria-hidden="true">→</span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="contactCard">
                  <div className="contactCardLabel">Demande</div>
                  <p className="contactCardText">
                    Décrivez votre besoin (contexte, objectif, délai). Même un message court suffit.
                  </p>
                  <a className="contactPill" href={mailtoHref}>
                    Envoyer un email
                    <span className="pillArrow" aria-hidden="true">→</span>
                  </a>
                </div>
              </aside>
            </div>

            <div className="contactFormWrap">
              <div className="contactFormCard">
                <div className="contactFormTop">
                  <div>
                    <h2 className="contactFormTitle">Message</h2>
                    <p className="contactFormHint">Je te réponds par email.</p>
                  </div>
                  <a className="contactPill ghost" href={mailtoHref}>
                    Ouvrir l’email
                    <span className="pillArrow" aria-hidden="true">→</span>
                  </a>
                </div>

                <form
                  className="contactForm"
                  onSubmit={(e) => {
                    e.preventDefault();
                    window.location.href = mailtoHref;
                  }}
                >
                  <label className="field">
                    <span>Nom</span>
                    <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Votre nom" />
                  </label>

                  <label className="field">
                    <span>Email</span>
                    <input
                      value={fromEmail}
                      onChange={(e) => setFromEmail(e.target.value)}
                      placeholder="votre@email.com"
                      type="email"
                    />
                  </label>

                  <label className="field full">
                    <span>Message</span>
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Ex : J’ai besoin d’un site vitrine rapide + SEO, ou d’un chatbot…"
                      rows={5}
                    />
                  </label>

                  <div className="contactFormActions">
                    <button className="contactSubmit" type="submit">
                      Envoyer
                      <span className="pillArrow" aria-hidden="true">→</span>
                    </button>
                    <p className="contactFormMini">
                      Ou écris directement à <a href={`mailto:${email}`}>{email}</a>
                    </p>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
