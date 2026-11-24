'use client';

import Link from 'next/link';
import { pathFor, Logo } from './Header';

function FooterCol({ title, items }) {
  return (
    <div className="footer-col">
      <h4>{title}</h4>
      {items.map((item) => (
        <Link href={pathFor(item)} key={item}>
          {item}
        </Link>
      ))}
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="footer-v2">
      <div className="section-shell footer-v2-card">
        <div className="footer-v2-top">
          <div className="footer-v2-ratings">
            <div className="footer-rating-pill">
              <span className="footer-rating-title">Capterra 4.6</span>
              <span className="footer-rating-stars">★★★★★</span>
            </div>
            <div className="footer-rating-pill">
              <span className="footer-rating-title">Eccellente</span>
              <span className="footer-rating-stars">★★★★★</span>
              <span className="footer-rating-sub">Trustpilot</span>
            </div>
          </div>

          <div className="footer-v2-socials" aria-label="Social media">
            <a href="#" aria-label="Facebook">f</a>
            <a href="#" aria-label="YouTube">▶</a>
            <a href="#" aria-label="Instagram">ig</a>
            <a href="#" aria-label="LinkedIn">in</a>
            <a href="#" aria-label="TikTok">♪</a>
          </div>
        </div>

        <div className="footer-v2-grid">
          <div className="footer-v2-brand-col">
            <Logo />
            <FooterCol
              title="Piattaforma"
              items={[
                'Tesoreria',
                'Conti',
                'Carte',
                'Fatturazione',
                'Pagamenti',
                'Prezzi'
              ]}
            />
          </div>

          <div className="footer-v2-col-group">
            <FooterCol
              title="Nerva"
              items={[
                'Chi siamo',
                'Lavora con noi',
                'Partner'
              ]}
            />
            <div className="footer-v2-contacts">
              <h4>Contatti</h4>
              <p>
                <span>Email</span>
                <a href="mailto:info@nerva.it">info@nerva.it</a>
              </p>
              <p>
                <span>Telefono</span>
                <a href="tel:0282955155">02 8295 5155</a>
              </p>
            </div>
          </div>

          <FooterCol
            title="Risorse"
            items={[
              'Blog',
              'Newsletter',
              'Strumenti'
            ]}
          />

          <FooterCol
            title="Informative"
            items={[
              'Privacy',
              'Note legali',
              'Termini e condizioni',
              'Cookie'
            ]}
          />
        </div>
      </div>

      <div className="section-shell footer-v2-legal-row">
        <div className="footer-v2-addresses">
          <p className="footer-v2-company">Nerva SH.P.K.</p>
          <p><strong>Sede operativa:</strong> Via Benigno Crespi 19, 20159 Milano</p>
          <p><strong>Sede legale:</strong> Via Mattine 5, 84043 Agropoli</p>
        </div>

        <div className="footer-v2-badges">
          <div className="footer-badge-slot">
            <span>public/assets/images/footer-badge-1.png</span>
          </div>
          <div className="footer-badge-slot">
            <span>public/assets/images/footer-badge-2.png</span>
          </div>
        </div>
      </div>

      <div className="section-shell footer-v2-bottom">
        <span>© 2026 Nerva SH.P.K. — P.IVA/CF [da completare] — REA [da completare] — PEC: nerva@legalmail.it — Capitale versato: €10.200,00</span>
      </div>
    </footer>
  );
}
