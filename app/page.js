import { ImageSlot } from '@/components/sections';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home(){
  return <>
    <div className="promo">NOVITÀ — <Link href="/demo/">Perla, l'agente AI di Nerva</Link> – Scopri di più</div>
    
    <main>

      <section className="hero-center section-shell">
        <div className="eyebrow">Piattaforma AI per imprese e commercialisti</div>
        <h1>Più controllo sui tuoi numeri aziendali con l'AI</h1>
        <p>Riduci fino al 90% il tempo per amministrazione e contabilità</p>
        <div className="hero-buttons center">
          <Link className="button primary" href="/demo/">Prova ora</Link>
          <Link className="button ghost" href="/demo/">Come funziona</Link>
        </div>
        <div className="hero-note">Non serve la carta di credito per iniziare</div>
        <div className="ratings center"><span>Trustpilot “Eccellente”</span><span>Oltre 5.000 aziende clienti</span><span>Azienda 100% italiana</span></div>
        <ImageSlot src="anim-hero.png" className="wide-anim"/>
      </section>

      <section className="perla section-shell">
        <div>
          <div className="eyebrow">Novità</div>
          <h2 className="h2big">Chiedi a Perla: l'agente AI di Nerva</h2>
          <p className="lead">Trasforma i dati aziendali in decisioni in tempo reale.</p>
          <Link className="button primary" href="/demo/">Scopri Perla</Link>
        </div>
        <ImageSlot src="anim-perla.png" className="anim-side"/>
      </section>

      <section className="agentica section-shell">
        <div>
          <div className="eyebrow">AI Agentica di Nerva</div>
          <h2 className="h2big">Tu hai il controllo, Nerva fa il lavoro per te</h2>
          <p className="lead">Nerva utilizza l'AI per riconciliare, categorizzare, sincronizzare movimenti e fatture. Così puoi dedicare più tempo a far crescere la tua azienda o il tuo studio, e restare in controllo delle decisioni finali.</p>
          <div className="hero-buttons"><Link className="button primary" href="/demo/">Prova ora</Link><Link className="button ghost" href="/demo/">Come funziona</Link></div>
        </div>
        <ImageSlot src="anim-ai-agentica.png" className="anim-side"/>
      </section>

      <section className="audience2 section-shell">
        <div className="eyebrow">A chi si rivolge Nerva</div>
        <h2 className="h2big">La piattaforma per aziende e commercialisti</h2>
        <div className="duo">
          <article className="biz">
            <span className="duo-tag">Aziende</span>
            <h3>Tutti i tuoi numeri sotto controllo</h3>
            <ul><li>Riconciliazione e categorizzazione automatica</li><li>Cashflow e previsioni di cassa in tempo reale</li><li>Scadenzario chiaro sempre aggiornato</li><li>App mobile per pagamenti e scadenze</li></ul>
            <Link href="/treasury/">Per aziende <ArrowRight size={16}/></Link>
          </article>
          <article className="acc">
            <span className="tag-new">NOVITÀ</span>
            <span className="duo-tag">Studi di commercialisti</span>
            <h3>Meno operatività, più consulenza</h3>
            <ul><li>Registrazione veloce di fatture e movimenti</li><li>Caricamento e invio di autofatture estere</li><li>Importazione del registro cespiti e rilevazione in fattura</li><li>Generazione e pagamento F24 in pochi clic</li></ul>
            <Link href="/accountants/">Per commercialisti <ArrowRight size={16}/></Link>
          </article>
        </div>
      </section>

      <section className="what section-shell">
        <h2 className="h2big">Cosa fa Nerva</h2>
        <p className="sub">Amministrazione e contabilità, tutto in un unico posto</p>
      </section>

      <section className="num-block section-shell">
        <div>
          <div className="num-label">01</div>
          <div className="num-name">Tesoreria</div>
          <h2>Cashflow e scadenzario sempre aggiornati</h2>
          <p className="lead">Tieni sotto controllo scadenze e flussi di cassa in tempo reale. L'AI abbina in automatico movimenti e fatture. Decidi tu se confermare o modificare.</p>
        </div>
        <ImageSlot src="anim-tesoreria.png" className="anim-side"/>
      </section>

      <section className="num-block section-shell">
        <ImageSlot src="anim-contabilita.png" className="anim-side"/>
        <div>
          <div className="num-label">02</div>
          <div className="num-name">Contabilità</div>
          <h2>Registrazioni contabili automatizzate</h2>
          <p className="lead">Automatizza fino al 95% delle registrazioni contabili del tuo studio. Scegli tu con quanti clienti iniziare. L'assistenza è diretta; no ticket.</p>
        </div>
      </section>

      <section className="num-block section-shell">
        <div>
          <div className="num-label">03</div>
          <div className="num-name">Banking</div>
          <h2>Conti, carte e pagamenti in un unico posto</h2>
          <p className="lead">Fai pagamenti da computer e app mobile in pochi clic. Gestisci le carte aziendali per il team con regole di spesa e tieni sotto controllo la tua cassa in ogni momento.</p>
        </div>
        <ImageSlot src="anim-banking.png" className="anim-side"/>
      </section>

      <section className="integrazioni section-shell">
        <h2 className="h2big">Si collega a tutto<br/>quello che già usi</h2>
        <p className="sub">Banche, software di contabilità, ERP. Nerva si collega al tuo gestionale in pochi click via API.</p>
        <ImageSlot src="integrazioni.png" className="wide-anim"/>
      </section>

      <section className="cta-final section-shell">
        <h2>Libera tempo per la tua impresa grazie all'AI</h2>
        <p>Richiedi una prova gratuita senza impegno.</p>
        <Link className="button primary" href="/demo/">Prova ora</Link>
      </section>

    </main>
    
    <div className="chat-bubble"><span className="avatar">N</span><span>Ciao, vuoi scoprire cosa fa Nerva? Chiedimi quello che vuoi.</span></div>
  </>
}
