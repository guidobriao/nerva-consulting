'use client';

import { useState } from 'react';
import Link from 'next/link';

function Slot({ file }) {
  return (
    <div className="img-slot">
      <span>public/assets/images/{file}</span>
    </div>
  );
}

const blogPagesData = {
  1: [
    {
      date: '13 Ottobre',
      title: 'Come aprire un’azienda in Italia da zero: la guida completa',
      href: '/company-setup/',
      file: 'blog-01-aprire-azienda.png'
    },
    {
      date: '08 Ottobre',
      title: 'Quanto costa aprire una SRL unipersonale: costi e guida',
      href: '/company-setup/',
      file: 'blog-02-srl-unipersonale.png'
    },
    {
      date: '06 Ottobre',
      title: 'Requisiti startup innovativa: guida completa e agevolazioni',
      href: '/company-setup/',
      file: 'blog-03-requisiti-startup.png'
    },
    {
      date: '24 Settembre',
      title: 'Quanto costa aprire una srl unipersonale: costi e guida',
      href: '/company-setup/',
      file: 'blog-04-costi-srl.png'
    },
    {
      date: '22 Settembre',
      title: 'Capitale sociale minimo srl: regole, importi e versamenti',
      href: '/company-setup/',
      file: 'blog-05-capitale-minimo.png'
    },
    {
      date: '21 Settembre',
      title: 'Versamento capitale sociale srl: guida a importi, metodi e regole',
      href: '/company-setup/',
      file: 'blog-06-versamento-capitale.png'
    }
  ],
  2: [
    {
      date: '18 Settembre',
      title: 'Compensare un credito IVA nell’F24: quando conviene',
      href: '/payments/',
      file: 'blog-07-credito-iva.png'
    },
    {
      date: '14 Settembre',
      title: 'Fatturazione elettronica: cosa cambia da luglio',
      href: '/invoicing/',
      file: 'blog-08-fatturazione-sdi.png'
    },
    {
      date: '10 Settembre',
      title: 'Riconciliazione incassi a rate: come automatizzare le partite aperte',
      href: '/treasury/',
      file: 'blog-09-riconciliazione.png'
    }
  ],
  3: [
    {
      date: '05 Settembre',
      title: 'Gestione della tesoreria per PMI: previsioni di cassa e liquidità',
      href: '/treasury/',
      file: 'blog-10-tesoreria.png'
    },
    {
      date: '01 Settembre',
      title: 'Conti aziendali e carte: come separare e controllare le spese',
      href: '/cards/',
      file: 'blog-11-conti-carte.png'
    },
    {
      date: '27 Agosto',
      title: 'Software AI per commercialisti: meno operatività, più consulenza',
      href: '/accountants/',
      file: 'blog-12-commercialisti.png'
    }
  ]
};

export default function BlogPage() {
  const [pageNum, setPageNum] = useState(1);
  const [email, setEmail] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);
  const [subscribed, setSubscribed] = useState(false);

  const posts = blogPagesData[pageNum] || blogPagesData[1];

  function handleNewsletterSubmit(e) {
    e.preventDefault();
    if (!email.trim() || !privacyAccepted) return;
    setSubscribed(true);
  }

  return (
    <main className="blg-page">
      <section className="blg-hero">
        <div className="blg-hero-inner">
          <span className="blg-pill">Blog finanziario</span>
          <h1>
            Blog Nerva: fisco, fatture e conti <span>aziendali</span>
          </h1>
          <p>
            Leggi i nostri ultimi articoli, guide utili e news su fisco, fatture e gestione finanziaria.
          </p>
        </div>
      </section>

      <section className="blg-posts-section">
        <div className="blg-posts-grid">
          {posts.map((post) => (
            <article className="blg-post-card" key={`${pageNum}-${post.date}-${post.title}`}>
              <div className="blg-post-media">
                <Slot file={post.file} />
                <span className="blg-date-badge">{post.date}</span>
              </div>
              <div className="blg-post-body">
                <h2>{post.title}</h2>
                <Link href={post.href} className="blg-read-link">
                  Leggi blog →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <nav className="blg-pagination" aria-label="Paginazione articoli">
          <button
            type="button"
            className="blg-page-btn"
            aria-label="Pagina precedente"
            onClick={() => setPageNum((p) => (p > 1 ? p - 1 : 17))}
          >
            &lt;
          </button>
          {[1, 2, 3].map((n) => (
            <button
              key={n}
              type="button"
              className={`blg-page-btn ${pageNum === n ? 'is-active' : ''}`}
              onClick={() => setPageNum(n)}
            >
              {n}
            </button>
          ))}
          <span className="blg-page-dots">...</span>
          <button
            type="button"
            className={`blg-page-btn ${pageNum === 17 ? 'is-active' : ''}`}
            onClick={() => setPageNum(17)}
          >
            17
          </button>
          <button
            type="button"
            className="blg-page-btn"
            aria-label="Pagina successiva"
            onClick={() => setPageNum((p) => (p < 17 ? p + 1 : 1))}
          >
            &gt;
          </button>
        </nav>
      </section>

      <section className="blg-newsletter-band">
        <div className="blg-newsletter-inner">
          <span className="blg-pill">Newsletter</span>
          <h2>
            Finanza d&apos;impresa <span>nella tua inbox</span>
          </h2>
          <p>
            Ogni mese ricevi tante notizie utili alla tua azienda a tema amministrazione, finanza e tesoreria.
          </p>

          {subscribed ? (
            <div className="blg-sub-success">
              <strong>Iscrizione completata!</strong>
              <p>Abbiamo registrato l&apos;indirizzo {email} per la newsletter mensile di Nerva.</p>
            </div>
          ) : (
            <form className="blg-newsletter-form" onSubmit={handleNewsletterSubmit}>
              <input
                type="email"
                required
                placeholder="Email*"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <label className="blg-check">
                <input
                  type="checkbox"
                  required
                  checked={privacyAccepted}
                  onChange={(e) => setPrivacyAccepted(e.target.checked)}
                />
                <span>
                  Confermo di aver preso visione dell&apos;
                  <Link href="/privacy-policy/">informativa sulla Privacy</Link> di Nerva.
                </span>
              </label>
              <button type="submit" className="button dark blg-sub-btn">
                Iscriviti
              </button>
            </form>
          )}
        </div>
      </section>

      <section className="blg-what-we-send">
        <div className="blg-what-head">
          <p className="blg-eyebrow">COSA TI MANDIAMO</p>
          <h2>
            Guide, notizie e novità di <span>prodotto</span>
          </h2>
        </div>

        <div className="blg-editorial-row">
          <div className="blg-editorial-copy">
            <p className="blg-eyebrow">01 &mdash; GUIDE</p>
            <h3>Le regole, spiegate in pratica</h3>
            <p>
              F24, IVA, regimi e adempimenti in italiano semplice: cosa dice la norma, cosa fare e dove si sbaglia di solito.
            </p>
          </div>
          <div className="blg-preview-card">
            <div className="blg-preview-header">
              <Slot file="blog-preview-guide.png" />
              <span className="blg-tag-pill">GUIDA</span>
            </div>
          </div>
        </div>

        <div className="blg-editorial-row blg-editorial-flip">
          <div className="blg-preview-card">
            <div className="blg-preview-header">
              <Slot file="blog-preview-news.png" />
              <span className="blg-tag-pill">NOTIZIA</span>
            </div>
          </div>
          <div className="blg-editorial-copy">
            <p className="blg-eyebrow">02 &mdash; NOTIZIE</p>
            <h3>Cosa cambia, e cosa significa per te</h3>
            <p>
              Novità su fisco, normativa e open banking appena diventano rilevanti.
            </p>
          </div>
        </div>

        <div className="blg-editorial-row">
          <div className="blg-editorial-copy">
            <p className="blg-eyebrow">03 &mdash; PRODOTTO</p>
            <h3>Cosa c&apos;è di nuovo in Nerva</h3>
            <p>
              Le funzioni appena uscite, spiegate con il caso concreto che risolvono: cosa cambia nel tuo lavoro di ogni giorno e dove trovarle in piattaforma.
            </p>
          </div>
          <div className="blg-preview-card">
            <div className="blg-preview-header">
              <Slot file="blog-preview-product.png" />
              <span className="blg-tag-pill">PRODOTTO</span>
            </div>
          </div>
        </div>
      </section>

      <section className="blg-final-cta">
        <div className="blg-final-cta-inner">
          <h2>
            Libera tempo per la tua impresa <span>grazie all&apos;AI</span>
          </h2>
          <p>Richiedi una prova gratuita senza impegno.</p>
          <div className="blg-trust-row">
            <span>Eccellente <strong>★★★★★</strong> ★ Trustpilot</span>
            <span>+5000 aziende clienti</span>
            <span>🇮🇹 100% Italiana</span>
          </div>
          <Link href="https://app.avren.it/login" className="button dark">
            Prova ora
          </Link>
        </div>
      </section>
    </main>
  );
}
