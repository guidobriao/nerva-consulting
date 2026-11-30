import Link from 'next/link';

export default function HowItWorksPage() {
  return (
    <main className="hiw-page">
      <section className="hiw-shell section-shell">
        <div className="hiw-form-card">
          <h1>Prova Nerva in pochi click</h1>
          <p className="hiw-sub">Prova gratuita, senza carta di credito.</p>
          <form className="hiw-form" action="https://app.avren.it/login">
            <label>
              Email di lavoro
              <input type="email" placeholder="nome@impresa.it" required />
            </label>
            <label>
              Cellulare aziendale
              <div className="hiw-phone">
                <span>+39</span>
                <input type="tel" placeholder="333 000 0000" />
              </div>
            </label>
            <label>
              Quale soluzione ti serve?
              <select defaultValue="">
                <option value="" disabled>Scegli un&apos;opzione</option>
                <option>Tesoreria</option>
                <option>Fatturazione</option>
                <option>Pagamenti</option>
                <option>Conti e carte</option>
                <option>Guido Assistant, agente AI</option>
              </select>
            </label>
            <label className="hiw-check">
              <input type="checkbox" required /> Ho letto e accetto l&apos;informativa sulla privacy
            </label>
            <button type="submit" className="button primary">Continua</button>
          </form>
        </div>

        <div className="hiw-side">
          <h2>Libera tempo e risorse per la tua impresa con l&apos;AI</h2>
          <div className="hiw-cards">
            <div className="hiw-card">
              <h3>Tutto in un unico posto</h3>
              <p>Banche, fatture e scadenze centralizzati in una sola piattaforma.</p>
            </div>
            <div className="hiw-card">
              <h3>Sicurezza dei dati</h3>
              <p>Server in Europa e oltre 100 integrazioni bancarie.</p>
            </div>
            <div className="hiw-card">
              <h3>5-8 ore risparmiate</h3>
              <p>In media ogni settimana su amministrazione e contabilità.</p>
            </div>
          </div>
          <p className="hiw-note">
            Vuoi parlare con noi? Scrivi a <a href="mailto:info@nerva.it">info@nerva.it</a>
          </p>
        </div>
      </section>
    </main>
  );
}
