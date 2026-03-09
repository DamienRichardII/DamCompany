'use client';

import Image from 'next/image';

export default function Header() {
  return (
    <header className="header">
      <div className="container headerInner">
        <a className="brand" href="/">
          <Image
            src="/brand/logo.png"
            alt="DamCompany"
            width={240}
            height={120}
            className="brandLogo"
            priority
          />
        </a>

        <div className="social" aria-label="Réseaux sociaux">
          <span><strong>Social media</strong></span>
          <span>—</span>
          <a href="https://www.instagram.com/dameflash.93/" target="_blank" rel="noreferrer">IG</a>
          <span>/</span>
          <a href="https://github.com/DamienRichardII" target="_blank" rel="noreferrer">GH</a>
          <span>/</span>
          <a href="https://www.linkedin.com/in/damien-richard-miyouna-ii-133544180/" target="_blank" rel="noreferrer">LK</a>
        </div>

        <button className="menuBtn" type="button" aria-label="Ouvrir le menu">
          <span className="dot" aria-hidden="true"></span>
          MENU
        </button>
      </div>
    </header>
  );
}
