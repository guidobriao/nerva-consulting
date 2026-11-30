import Link from 'next/link';

function Slot({ file }) {
  return (
    <div className="img-slot">
      <span>public/assets/images/{file}</span>
    </div>
  );
}

const values = [
  {
    title: 'Ambizione',
    desc: 'Non ci fermiamo mai: ci poniamo sempre obiettivi molto sfidanti.'
  },
  {
    title: 'Pragmatismo',
    desc: 'Le nostre azioni sono concrete, misurabili, orientate ai risultati, efficaci e coerenti.'
  },
  {
    title: 'Efficienza',
    desc: 'Vogliamo avere i risultati migliori con lo stretto necessario.'
  },
  {
    title: 'Integrità',
    desc: 'Prendiamo decisioni restando fedeli a chi siamo, senza secondi fini.'
  }
];

export default function AboutUsPage() {
  return (
    <main className="abt-page">
      <section className="abt-hero">
        <div className="abt-hero-inner">
          <span className="abt-pill">Chi siamo</span>
          <h1>
            Vogliamo rendere semplice la gestione amministrativa, finanziaria e contabile di imprese e commercialisti grazie <span>all&apos;AI</span>
          </h1>
          <p>
            Lo facciamo misurando quello che imprese e commercialisti non devono più fare, o fanno meglio, grazie a Nerva.
          </p>
          <div className="abt-hero-actions">
            <Link className="button dark" href="/open-positions/">Scopri le posizioni aperte</Link>
          </div>
        </div>
      </section>

      <section className="abt-mission">
        <div className="abt-mission-copy">
          <p className="abt-eyebrow">LA NOSTRA MISSIONE</p>
          <h2>Perché <span>Nerva?</span></h2>
          <p>
            Nerva nasce per aiutare le piccole e medie imprese e gli studi commercialisti a semplificare la gestione amministrativa e finanziaria con la tecnologia.
          </p>
          <p>
            Il nome &ldquo;Nerva&rdquo; si ispira alla Nerva, figura della mitologia greco-romana capace di interpretare i segni e prevedere il futuro. Le Nerva aiutavano gli eroi a compiere missioni straordinarie.
          </p>
          <p>
            Allo stesso modo, Nerva aiuta chi fa impresa ad avere una visione chiara e a prendere decisioni consapevoli.
          </p>
        </div>
        <Slot file="about-01-missione.png" />
      </section>

      <section className="abt-values">
        <p className="abt-eyebrow abt-center">LA NOSTRA CULTURA</p>
        <h2 className="abt-center">I nostri <span>valori</span></h2>

        <div className="abt-values-grid">
          {values.map((v) => (
            <article className="abt-value-card" key={v.title}>
              <span className="abt-value-icon" aria-hidden="true">✦</span>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="abt-quote-band">
        <div className="abt-quote-inner">
          <Slot file="about-02-ceo.png" />
          <div className="abt-quote-copy">
            <span className="abt-quote-marks" aria-hidden="true">“</span>
            <blockquote>
              Vogliamo che Nerva sia il posto dove prendersi cura e far crescere la propria impresa o studio, grazie alla semplicità e all&apos;automazione che offre oggi la tecnologia.
            </blockquote>
            <p className="abt-author">
              <strong>Mattia Montepara</strong>
              <span>CEO &amp; Co-founder di Nerva</span>
            </p>
          </div>
        </div>
      </section>

      <section className="abt-join">
        <div className="abt-join-inner">
          <h2>Vuoi entrare in <span>Nerva</span></h2>
          <p>
            Cerchiamo persone motivate e desiderose di fare la differenza per le PMI e per il futuro dell&apos;Italia.
          </p>
          <Link className="button dark" href="/open-positions/">Scopri le posizioni aperte</Link>
        </div>
      </section>
    </main>
  );
}
