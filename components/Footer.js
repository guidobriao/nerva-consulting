'use client';

import Link from 'next/link';
import { Logo } from './Header';
import { ALL_PAGES, useSite } from './SiteProvider';

const basePrefix = process.env.NODE_ENV === 'production' ? '/nerva-consulting' : '';

const LEGAL_ITEMS = [
  { key: 'privacy', href: '/privacy-policy/', labels: { en: 'Privacy', it: 'Privacy', pt: 'Privacidade' } },
  { key: 'legal-notes', href: '#', labels: { en: 'Legal notes', it: 'Note legali', pt: 'Notas legais' } },
  { key: 'terms', href: '#', labels: { en: 'Terms & conditions', it: 'Termini & condizioni', pt: 'Termos e condições' } },
  { key: 'cookies', href: '#', labels: { en: 'Cookies', it: 'Cookies', pt: 'Cookies' } },
  { key: 'api-integrations', href: '#', labels: { en: 'API integrations', it: 'Integrazioni API', pt: 'Integrações API' } },
];

const FOOTER_HEADINGS = {
  en: {
    platform: 'Platform',
    company: 'Nerva',
    resources: 'Resources',
    legal: 'Legal',
  },
  it: {
    platform: 'Piattaforma',
    company: 'Nerva',
    resources: 'Risorse',
    legal: 'Informative',
  },
  pt: {
    platform: 'Plataforma',
    company: 'Nerva',
    resources: 'Recursos',
    legal: 'Informações',
  },
};

export default function Footer() {
  const { lang } = useSite();
  const h = FOOTER_HEADINGS[lang] || FOOTER_HEADINGS.en;
  const labelFor = (p) => p.labels[lang] || p.labels.en;

  const platformPages = ALL_PAGES.filter((p) => p.nav !== false && p.group === 'features' && p.visible);
  const companyPages = ALL_PAGES.filter(
    (p) => p.nav !== false && (p.key === 'about-us' || p.key === 'careers') && p.visible
  );
  const resourceOrder = ["journey", "pricing", "blog", "tools"];
  const resourcePages = ALL_PAGES
    .filter((p) => p.nav !== false && resourceOrder.includes(p.key) && p.visible)
    .sort((a, b) => resourceOrder.indexOf(a.key) - resourceOrder.indexOf(b.key));

  return (
    <footer className="footer-v2">
      <div className="section-shell footer-v2-card">
        <div className="footer-v2-top">
          <div className="footer-v2-brandmark">
            <Logo />
          </div>

          <div className="footer-v2-socials" aria-label="Social media">
            <a href="#" aria-label="LinkedIn">
              <img src={`${basePrefix}/assets/icons/linkedin-footer.svg`} alt="LinkedIn" />
            </a>
            <a href="#" aria-label="Twitter">
              <img src={`${basePrefix}/assets/icons/twitter-footer.svg`} alt="Twitter" />
            </a>
          </div>
        </div>

        <div className="footer-v2-grid">
          <div className="footer-v2-brand-col">
            <div className="footer-col">
              <h4>{h.platform}</h4>
              {platformPages.map((item) => (
                <Link href={item.path} key={item.key}>
                  {labelFor(item)}
                </Link>
              ))}
            </div>
          </div>

          <div className="footer-v2-col-group">
            <div className="footer-col">
              <h4>{h.company}</h4>
              {companyPages.map((item) => (
                <Link href={item.path} key={item.key}>
                  {labelFor(item)}
                </Link>
              ))}
            </div>
          </div>

          <div className="footer-col">
            <h4>{h.resources}</h4>
            {resourcePages.map((item) => (
              <Link href={item.path} key={item.key}>
                {labelFor(item)}
              </Link>
            ))}
          </div>

          <div className="footer-col">
            <h4>{h.legal}</h4>
            {LEGAL_ITEMS.map((item) => (
              <a href={item.href} key={item.key}>
                {labelFor(item)}
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="section-shell footer-v2-legal-row">
        <div className="footer-v2-addresses">
          <p className="footer-v2-company">GABRIELE GUIDOTTI</p>
          <p><strong>{lang === "en" ? "Tax domicile:" : lang === "pt" ? "Domicílio fiscal:" : "Domicilio fiscale:"}</strong> Via Trento 8, 56126 Pisa (PI)</p>
        </div>
      </div>

      <div className="section-shell footer-v2-bottom">
        <span>© 2026 GABRIELE GUIDOTTI - {lang === "en" ? "VAT ID:" : lang === "pt" ? "NIF:" : "P.IVA:"} 02587380508 - {lang === "en" ? "Tax code:" : lang === "pt" ? "Código fiscal:" : "C.F.:"} GDTGRL01L02G702S</span>
      </div>
    </footer>
  );
}
