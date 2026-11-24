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

const fourReasons = [
  {
    title: 'Impatto',
    desc: 'Il tuo lavoro ha un effetto reale e tangibile. Siamo in piena trasformazione: chi entra oggi contribuisce a costruire quello che Nerva sarà tra qualche anno.'
  },
  {
    title: 'Crescita',
    desc: 'Crescita personale e di ruolo. Puoi ampliare le competenze, cambiare perimetro, muoverti internamente, non solo fare carriera in verticale.'
  },
  {
    title: 'Flessibilità',
    desc: 'Crediamo e adottiamo un modello ibrido del lavoro, declinato in modo diverso in base alle esigenze dei vari team e dell’azienda.'
  },
  {
    title: 'Cultura',
    desc: 'Densità di talento. Persone giovani ma con know-how internazionale, che ti supportano e ti sfidano, allineate agli stessi valori.'
  }
];

const dailyValues = [
  {
    title: 'Ambizione',
    desc: 'Ci poniamo sempre obiettivi sfidanti. Non ci accontentiamo dell’“abbastanza buono”: cerchiamo la versione migliore di quello che facciamo.'
  },
  {
    title: 'Pragmatismo',
    desc: 'Azioni concrete, misurabili, orientate ai risultati. Decidiamo sulla base di dati e fatti, non di opinioni.'
  },
  {
    title: 'Efficienza',
    desc: 'Rispettiamo il tempo e l’energia di tutti: niente riunioni inutili, niente processi pesanti.'
  },
  {
    title: 'Integrità',
    desc: 'Decisioni trasparenti e coerenti, senza secondi fini, anche quando risultano scomode.'
  }
];

const practiceCards = [
  {
    title: 'Nella selezione',
    desc: 'Domande comportamentali e situazionali legate ai valori: vogliamo capire come pensi e come agisci, non solo cosa sai fare.'
  },
  {
    title: 'Nel feedback quotidiano',
    desc: 'Cultura del feedback diretto e non gerarchico: chiunque, a qualsiasi livello, può dare e ricevere feedback.'
  },
  {
    title: 'Nell’onboarding',
    desc: 'Nel primo mese passerai del tempo con i vari team per conoscere i nostri clienti e capire per chi lavoriamo ogni giorno.'
  }
];

const selectionSteps = [
  {
    n: '1',
    label: 'Candidatura',
    title: 'Invio candidatura',
    desc: 'Invia la tua candidatura online in pochi minuti. Spesso oltre all’invio del CV ti chiediamo anche di rispondere a qualche domanda o di allegare portfolio o track record dei lavori precedenti.',
    file: 'careers-step-sel-1-candidatura.png'
  },
  {
    n: '2',
    label: 'Screening',
    title: 'CV screening',
    desc: 'Il team HR valuta la candidatura e ti ricontatta. Nel caso te lo stessi chiedendo: la selezione è fatta da persone, non dall’AI, ma la tecnologia ci aiuta a rendere i processi più veloci ed efficienti.',
    file: 'careers-step-sel-2-screening.png'
  },
  {
    n: '3',
    label: 'HR',
    title: 'Colloquio con HR',
    desc: 'Una volta contattato da HR, riceverai l’invito per una prima chiamata su motivazioni, valori e aspettative. Questo ci aiuta ad avere una panoramica e capire se possiamo essere un buon “match”.',
    file: 'careers-step-sel-3-hr.png'
  },
  {
    n: '4',
    label: 'Manager',
    title: 'Colloquio con il manager',
    desc: 'In questa fase scendiamo un po’ più in profondità. Il manager ti farà domande per capire meglio la tua esperienza, le tue competenze e le aspettative calate sul ruolo per cui ti stai candidando.',
    file: 'careers-step-sel-4-manager.png'
  },
  {
    n: '5',
    label: 'Tecnico',
    title: 'Colloquio tecnico',
    desc: 'Opzionale in base alla posizione, questo passaggio prevede la discussione di un progetto assegnato al termine dell’ultimo colloquio oppure una serie di domande specifiche più tecniche.',
    file: 'careers-step-sel-5-tecnico.png'
  },
  {
    n: '6',
    label: 'Co-founder',
    title: 'Colloquio con un co-founder',
    desc: 'Ultimo step: conoscerai direttamente uno dei tre fondatori di Nerva (Mattia Montepara, Dario Prencipe o Lorenzo Liguori). Sarà una chiacchierata informale, ma importante. Costruire la cultura aziendale parte soprattutto dalle persone.',
    file: 'careers-step-sel-6-cofounder.png'
  }
];

const onboardingSteps = [
  {
    n: '1',
    label: 'Primo giorno',
    title: 'Primo giorno',
    desc: 'Onboarding con HR e IT, e conoscenza del tuo manager e del team con cui lavorerai. Riceverai il kit di benvenuto oltre all’entusiasmo di tutto il team di Nerva.',
    file: 'careers-step-onb-1-primo-giorno.png'
  },
  {
    n: '2',
    label: 'Prime 2 settimane',
    title: 'Prime due settimane',
    desc: 'Saranno dedicate all’ascolto, alla formazione, alle domande e allo shadowing con il tuo team per entrare subito nel vivo delle attività.',
    file: 'careers-step-onb-2-prime-due-settimane.png'
  }
];

export default function CareersPage() {
  const [mode, setMode] = useState('selezione');
  const [activeSelection, setActiveSelection] = useState(0);
  const [activeOnboarding, setActiveOnboarding] = useState(0);

  const isSelection = mode === 'selezione';
  const stepsList = isSelection ? selectionSteps : onboardingSteps;
  const currentIndex = isSelection ? activeSelection : activeOnboarding;
  const currentStep = stepsList[currentIndex];

  function setStepIndex(nextIdx) {
    const wrapped = (nextIdx + stepsList.length) % stepsList.length;
    if (isSelection) setActiveSelection(wrapped);
    else setActiveOnboarding(wrapped);
  }

  return (
    <main className="car-page">
      <section className="car-hero">
        <div className="car-hero-inner">
          <span className="car-pill">Lavora con noi</span>
          <h1>
            Un team di talenti dove crescere e <span>fare la differenza</span>
          </h1>
          <p>
            Unisciti a Nerva per contribuire alla digitalizzazione di migliaia di aziende e commercialisti, grazie alla tecnologia.
          </p>
          <div className="car-hero-actions">
            <a className="button dark" href="/open-positions/">Scopri le posizioni aperte</a>
          </div>
          <div className="car-hero-photo">
            <Slot file="careers-01-team.png" />
          </div>
        </div>
      </section>

      <section className="car-reasons">
        <p className="car-eyebrow">PERCHÉ LAVORARE IN NERVA</p>
        <h2>
          4 buoni motivi per lavorare <span>in Nerva</span>
        </h2>

        <div className="car-reasons-grid">
          {fourReasons.map((r) => (
            <article className="car-reason-card" key={r.title}>
              <span className="car-icon" aria-hidden="true">✦</span>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="car-culture-band">
        <div className="car-culture-inner">
          <div className="car-culture-top">
            <div>
              <p className="car-eyebrow car-eyebrow-light">LA NOSTRA CULTURA</p>
              <h2>I valori che viviamo ogni giorno</h2>
            </div>

            <div className="car-values-list">
              {dailyValues.map((v) => (
                <div className="car-value-row" key={v.title}>
                  <h3>{v.title}</h3>
                  <p>{v.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="car-practice">
            <h3>Come si traducono nella pratica</h3>
            <div className="car-practice-grid">
              {practiceCards.map((p) => (
                <article className="car-practice-card" key={p.title}>
                  <h4>{p.title}</h4>
                  <p>{p.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="car-process">
        <p className="car-eyebrow car-center">COME LAVORIAMO INSIEME</p>
        <h2 className="car-center">
          Selezione e <span>onboarding</span>
        </h2>

        <div className="car-mode-switch" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={isSelection}
            className={`car-mode-btn ${isSelection ? 'is-active' : ''}`}
            onClick={() => setMode('selezione')}
          >
            Selezione
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isSelection}
            className={`car-mode-btn ${!isSelection ? 'is-active' : ''}`}
            onClick={() => setMode('onboarding')}
          >
            Onboarding
          </button>
        </div>

        <p className="car-mode-desc">
          {isSelection
            ? 'Un percorso chiaro, senza sorprese: sai sempre a che punto sei.'
            : 'Una immersione totale nel team di Nerva per capire cosa facciamo, come lavoriamo e come parliamo.'}
        </p>

        <div className="car-steps-bar">
          {stepsList.map((s, idx) => (
            <button
              key={s.n}
              type="button"
              className={`car-step-pill ${currentIndex === idx ? 'is-active' : ''}`}
              onClick={() => setStepIndex(idx)}
            >
              <span>{s.n}</span>
              <span>{s.label}</span>
            </button>
          ))}
        </div>

        <div className="car-carousel-wrap">
          <button
            type="button"
            className="car-nav-arrow"
            aria-label="Step precedente"
            onClick={() => setStepIndex(currentIndex - 1)}
          >
            ←
          </button>

          <div className="car-step-card">
            <div className="car-step-copy">
              <span className="car-step-icon" aria-hidden="true">▣</span>
              <h3>{currentStep.title}</h3>
              <p>{currentStep.desc}</p>
            </div>
            <Slot file={currentStep.file} />
          </div>

          <button
            type="button"
            className="car-nav-arrow"
            aria-label="Step successivo"
            onClick={() => setStepIndex(currentIndex + 1)}
          >
            →
          </button>
        </div>

        <div className="car-center-cta">
          <a className="button dark" href="/open-positions/">Scopri le posizioni aperte</a>
        </div>
      </section>

      <section className="car-benefits">
        <p className="car-eyebrow">BENEFIT AZIENDALI</p>
        <h2>
          Oltre il <span>lavoro</span>
        </h2>
        <p className="car-benefits-sub">
          Come azienda offriamo una serie di benefit che permettano a tutti i dipendenti di conciliare lavoro e vita personale.
        </p>

        <div className="car-benefits-grid">
          <article className="car-benefit-dark">
            <span className="car-icon-light" aria-hidden="true">✦</span>
            <h3>Budget welfare</h3>
            <p>
              Un budget annuale da usare come preferisci per formazione, viaggi o intrattenimento, sì anche per Amazon, Netflix e Spotify.
            </p>
            <span className="car-benefit-tag">✓ Per tutto il team</span>
          </article>

          <div className="car-benefits-right">
            <article className="car-benefit-soft car-benefit-wide">
              <span className="car-icon" aria-hidden="true">🏛</span>
              <div>
                <h3>Ufficio funzionale</h3>
                <p>Abbiamo un ufficio in zona Maciachini con sale meeting, cucina e ping pong.</p>
              </div>
            </article>

            <div className="car-benefits-pair">
              <article className="car-benefit-soft">
                <span className="car-icon" aria-hidden="true">▣</span>
                <h3>Buoni pasto</h3>
                <p>Hai ticket da 8 euro per ogni giorno lavorativo, anche quando lavori da casa.</p>
              </article>

              <article className="car-benefit-card">
                <span className="car-icon" aria-hidden="true">◎</span>
                <h3>Remote / ibrido</h3>
                <p>In base al ruolo concorderai con il tuo manager quanto lavorare in remote-working.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      <section className="p-faq">
        <p className="p-eyebrow">DOMANDE FREQUENTI</p>
        <h2>Hai delle domande?</h2>
        <details open>
          <summary>Quanto dura il processo di selezione?</summary>
          <p>
            Riceverai un riscontro dopo ogni step, positivo o negativo che sia: è un impegno che prendiamo con ogni candidato. Se una fase richiede tempi più lunghi del previsto, te lo comunichiamo.
          </p>
        </details>
        <details>
          <summary>I colloqui sono online o in presenza?</summary>
          <p>
            Sono sempre online, salvo eccezioni per alcuni ruoli specifici: in quel caso te lo segnaliamo noi in anticipo.
          </p>
        </details>
        <details>
          <summary>Che percorso di crescita posso aspettarmi?</summary>
          <p>
            Abbiamo review periodiche con il/la tuo/a manager dove si parla esplicitamente di avanzamento e obiettivi. Chi arriva junior in un ruolo cresce in base ai risultati.
          </p>
        </details>
        <details>
          <summary>Come funziona il bonus sales?</summary>
          <p>
            Va a obiettivi ed è uncapped: più superi il target, più guadagni.
          </p>
        </details>
      </section>

      <section className="car-cta" id="posizioni-aperte">
        <h2>
          Scegli un lavoro dove <span>crescere, imparare, avere impatto</span>
        </h2>
        <p>
          Un posto dove succedono cose nuove ogni giorno, un ambiente dove poter essere te stesso e crescere professionalmente.
        </p>
        <div className="car-cta-actions">
          <Link className="button dark" href="/open-positions/">Scopri le posizioni aperte</Link>
          <Link className="button car-btn-outline" href="/spontaneous-application/">Candidatura spontanea</Link>
        </div>
        <div className="car-cta-trust">
          <span>Eccellente <strong>★★★★★</strong> ★ Trustpilot</span>
          <span>+5000 aziende clienti</span>
          <span>🇮🇹 100% Italiana</span>
        </div>
        <p className="car-privacy-note">
          Candidandoti dichiari di aver preso visione dell&apos;informativa privacy per i candidati.
        </p>
      </section>
    </main>
  );
}
