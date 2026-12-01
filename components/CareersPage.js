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

function IconSlot({ file, className = '' }) {
  return (
    <span className={`car-icon-slot ${className}`.trim()} aria-hidden="true">
      <span>public/assets/icons/{file}</span>
    </span>
  );
}

const fourReasons = [
  {
    icon: 'careers-reason-1.svg',
    title: 'Impatto',
    desc: 'Il tuo lavoro ha un effetto reale e tangibile. Siamo in piena trasformazione: chi entra oggi contribuisce a costruire quello che Nerva sarà tra qualche anno.'
  },
  {
    icon: 'careers-reason-2.svg',
    title: 'Crescita',
    desc: 'Crescita personale e di ruolo. Puoi ampliare le competenze, cambiare perimetro, muoverti internamente, non solo fare carriera in verticale.'
  },
  {
    icon: 'careers-reason-3.svg',
    title: 'Flessibilità',
    desc: 'Crediamo e adottiamo un modello ibrido del lavoro, declinato in modo diverso in base alle esigenze dei vari team e dell’impresa.'
  },
  {
    icon: 'careers-reason-4.svg',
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
          <div className="car-hero-badge-card">
            <IconSlot file="careers-hero.svg" className="car-hero-badge-icon" />
            <span className="car-hero-badge-label">Lavora con noi</span>
          </div>
          <h1>
            <span className="car-navy">Un team di talenti dove crescere e </span>
            <span className="car-cobalt">fare la differenza</span>
          </h1>
          <p>
            Unisciti a Nerva per contribuire alla digitalizzazione di migliaia di imprese e commercialisti, grazie alla tecnologia.
          </p>
          <div className="car-hero-actions">
            <Link className="button car-cta-btn-navy" href="/open-positions/" style={{ backgroundColor: "#0b1f4b", borderColor: "#0b1f4b", color: "#ffffff" }}>Scopri le posizioni aperte</Link>
          </div>
          <div className="car-hero-photo">
            <Slot file="careers-01-team.png" />
          </div>
        </div>
      </section>

      <section className="car-reasons car-reasons-centered">
        <p className="car-eyebrow car-eyebrow-normalcase">Perché lavorare in Nerva</p>
        <h2>
          4 buoni motivi per lavorare <span>in Nerva</span>
        </h2>

        <div className="car-reasons-grid">
          {fourReasons.map((r) => (
            <article className="car-reason-card" key={r.title}>
              <span className="car-why-icon-slot"><span>public/assets/icons/{r.icon}</span></span>
              <h3>{r.title}</h3>
              <p>{r.desc}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="car-culture-navy-band">
        <div className="car-culture-navy-inner">
          <div className="car-culture-header-block">
            <p className="car-eyebrow car-eyebrow-light">La nostra cultura</p>
            <h2 className="car-culture-white-title">I valori che viviamo ogni giorno</h2>
          </div>

          <div className="car-values-ruled-list">
            {dailyValues.map((v) => (
              <div className="car-value-ruled-row" key={v.title}>
                <h3>{v.title}</h3>
                <p>{v.desc}</p>
              </div>
            ))}
          </div>

          <div className="car-practice-centered">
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
        <p className="car-eyebrow car-center">Come lavoriamo insieme</p>
        <h2 className="car-center">
          Selezione e <span>onboarding</span>
        </h2>

        <div className="car-mode-switch" role="tablist" aria-label="Percorso selezione e onboarding">
          <button
            type="button"
            role="tab"
            aria-selected={isSelection}
            className={`car-mode-btn ${isSelection ? "is-active" : ""}`}
            onClick={() => setMode("selezione")}
          >
            Selezione
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={!isSelection}
            className={`car-mode-btn ${!isSelection ? "is-active" : ""}`}
            onClick={() => setMode("onboarding")}
          >
            Onboarding
          </button>
        </div>

        <p className="car-mode-desc">
          {isSelection
            ? "Un percorso chiaro, senza sorprese: sai sempre a che punto sei."
            : "Un inserimento graduale e accompagnato per conoscere team, prodotti e clienti fin dai primi giorni."}
        </p>

        <div className="car-steps-bar">
          {stepsList.map((step, idx) => {
            const active = idx === currentIndex;
            return (
              <button
                type="button"
                key={`${mode}-${step.n}-${step.label}`}
                className={`car-step-pill ${active ? "is-active" : ""}`}
                onClick={() => setStepIndex(idx)}
              >
                <span className="car-step-pill-num">{step.n}</span>
                <span>{step.label}</span>
              </button>
            );
          })}
        </div>

        <div className="car-step-stage-wrap">
          <button
            type="button"
            className="car-step-arrow"
            aria-label="Step precedente"
            onClick={() => setStepIndex(currentIndex - 1)}
          >
            ←
          </button>

          <div className="car-step-card">
            <div className="car-step-copy">
              <IconSlot file="careers-step-icon.svg" className="car-step-icon-slot" />
              <h3>{currentStep.title}</h3>
              <p>{currentStep.desc}</p>
            </div>
            <div className="car-step-media">
              <Slot file={currentStep.file} alt={currentStep.title} />
            </div>
          </div>

          <button
            type="button"
            className="car-step-arrow"
            aria-label="Step successivo"
            onClick={() => setStepIndex(currentIndex + 1)}
          >
            →
          </button>
        </div>

        <div className="car-step-dots" aria-label="Selettore step">
          {stepsList.map((step, idx) => (
            <button
              type="button"
              key={`dot-${mode}-${step.n}`}
              aria-label={`Vai allo step ${step.n}`}
              className={`car-step-dot ${idx === currentIndex ? "is-active" : ""}`}
              onClick={() => setStepIndex(idx)}
            />
          ))}
        </div>

        <div className="car-center-cta">
          <Link className="button dark" href="/open-positions/">
            Scopri le posizioni aperte
          </Link>
        </div>
      </section>

      <div className="car-section-divider" aria-hidden="true" />
      <section className="car-benefits">
        <p className="car-eyebrow">Benefit aziendali</p>
        <h2><span className="car-title-navy" style={{ color: "#0b1f4b" }}>Oltre</span> <span className="car-title-cobalt" style={{ color: "#0047ab" }}>il lavoro</span></h2>
        <p className="car-benefits-sub">
          Come impresa offriamo una serie di benefit che permettano a tutti i dipendenti di conciliare lavoro e vita personale.
        </p>

        <div className="car-benefits-grid">
          <article className="car-benefit-dark car-benefit-welfare">
            <span className="car-benefit-icon-slot" aria-hidden="true"><span>public/assets/icons/careers-benefit-welfare.svg</span></span>
            <h3>Budget welfare</h3>
            <p>
              Un budget annuale da usare come preferisci per formazione, viaggi o intrattenimento, sì anche per Amazon, Netflix e Spotify.
            </p>
            <span className="car-benefit-tag car-tag-navy" style={{ backgroundColor: "#0b1f4b", color: "#ffffff", borderColor: "rgba(255, 255, 255, 0.28)" }}>✓ Per tutto il team</span>
          </article>

          <div className="car-benefits-right">
            <article className="car-benefit-soft car-benefit-wide car-benefit-office">
              <span className="car-benefit-icon-slot" aria-hidden="true"><span>public/assets/icons/careers-benefit-office.svg</span></span>
              <div>
                <h3>Ufficio funzionale</h3>
                <p>Abbiamo un ufficio in zona Maciachini con sale meeting, cucina e ping pong.</p>
              </div>
            </article>

            <div className="car-benefits-pair">
              <article className="car-benefit-soft car-benefit-meal">
                <span className="car-benefit-icon-slot" aria-hidden="true"><span>public/assets/icons/careers-benefit-meal.svg</span></span>
                <h3>Buoni pasto</h3>
                <p>Hai ticket da 8 euro per ogni giorno lavorativo, anche quando lavori da casa.</p>
              </article>

              <article className="car-benefit-card">
                <IconSlot file="careers-benefit-remote.svg" className="car-benefit-icon-slot" />
                <h3>Remote / ibrido</h3>
                <p>In base al ruolo concorderai con il tuo manager quanto lavorare in remote-working.</p>
              </article>
            </div>
          </div>
        </div>
      </section>

      
      <div className="car-section-divider" aria-hidden="true" />
      <section className="car-life-band">
        <div className="car-life-inner">
          <span className="car-life-pill">Dentro Nerva</span>
          <h2>
            <span className="car-life-white">La vita in ufficio </span>
            <span className="car-life-sky">(e non)</span>
          </h2>
          <p className="car-life-sub">
            Momenti di lavoro, confronto e vita quotidiana del team tra Milano, remote e trasferte.
          </p>

          <div className="car-life-collage">
            <div className="car-life-main">
              <Slot file="careers-life-1.png" alt="Vita in ufficio Nerva" className="car-life-slot" />
            </div>
            <div className="car-life-side-grid">
              <div className="car-life-thumb">
                <Slot file="careers-life-2.png" alt="Team Nerva 2" className="car-life-slot" />
              </div>
              <div className="car-life-thumb">
                <Slot file="careers-life-3.png" alt="Team Nerva 3" className="car-life-slot" />
              </div>
              <div className="car-life-thumb">
                <Slot file="careers-life-4.png" alt="Team Nerva 4" className="car-life-slot" />
              </div>
              <div className="car-life-thumb">
                <Slot file="careers-life-5.png" alt="Team Nerva 5" className="car-life-slot" />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="car-cta" id="posizioni-aperte">
        <div className="car-cta-inner">
          <h2>
            <span className="car-navy">Scegli un lavoro dove </span>
            <span className="car-cobalt">crescere, imparare, avere impatto</span>
          </h2>
          <p>
            Un posto dove succedono cose nuove ogni giorno, un ambiente dove poter essere te stesso e crescere professionalmente.
          </p>
          <div className="car-cta-actions">
            <Link className="button car-cta-btn-navy" href="/open-positions/" style={{ backgroundColor: "#0b1f4b", borderColor: "#0b1f4b", color: "#ffffff" }}>Scopri le posizioni aperte</Link>
            <Link className="button car-cta-btn-white" href="/spontaneous-application/" style={{ backgroundColor: "#ffffff", borderColor: "rgba(11, 31, 75, 0.22)", color: "#0b1f4b" }}>Candidatura spontanea</Link>
          </div>
          <p className="car-privacy-note">
            Candidandoti dichiari di aver preso visione dell&apos;informativa privacy per i candidati.
          </p>
        </div>
      </section>

      <section className="p-faq">
        <p className="p-eyebrow">Domande frequenti</p>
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
    </main>
  );
}
