'use client';

import Link from 'next/link';
import { useSite } from './SiteProvider';

const CONTENT = {
  it: {
    title: 'Prova Nerva in pochi clic',
    sub: 'Inserisci i tuoi dati per richiedere una prova gratuita. Non serve la carta di credito per iniziare.',
    emailLabel: 'Email di lavoro *',
    emailPlaceholder: 'nome@azienda.it',
    phoneLabel: 'Cellulare aziendale *',
    phonePrefix: '+39',
    phonePlaceholder: '333 000 0000',
    needLabel: 'Che tipo di soluzione cerchi? *',
    needPlaceholder: 'Seleziona una soluzione',
    needs: [
      'Per Privato',
      'Per Azienda',
      'Sono un Consulente',
      'Sono un Commercialista'
    ],
    privacyPrefix: "Confermo di aver preso visione dell'",
    privacyLink: 'informativa sulla Privacy',
    privacySuffix: ' di Nerva.',
    submit: 'Continua',
    sideTitleLead: 'Libera tempo e risorse per la tua azienda ',
    sideTitleHighlight: "grazie all'AI",
    cards: [
      {
        icon: 'public/assets/icons/hiw-all-in-one.svg',
        title: 'Tutto in un unico posto',
        desc: 'Cassa, fatture, scadenze, pagamenti tutti in un unico posto. Niente più carta o Excel.'
      },
      {
        icon: 'public/assets/icons/hiw-security.svg',
        title: 'I tuoi dati sono al sicuro',
        desc: 'I nostri server sono protetti e situati in Europa. Oltre 100 banche integrate e più di 5000 clienti.'
      },
      {
        icon: 'public/assets/icons/hiw-time.svg',
        title: 'Da 5 a 8 ore risparmiate ogni settimana',
        desc: "L'AI fa le cose al posto tuo, mentre tu hai sempre il controllo."
      }
    ]
  },
  en: {
    title: 'Try Nerva in a few clicks',
    sub: 'Enter your details to request a free trial. No credit card required to get started.',
    emailLabel: 'Work email *',
    emailPlaceholder: 'name@company.com',
    phoneLabel: 'Work mobile *',
    phonePrefix: '+39',
    phonePlaceholder: '333 000 0000',
    needLabel: 'What kind of solution are you looking for? *',
    needPlaceholder: 'Select a solution',
    needs: [
      'For Individuals',
      'For Business',
      'I am a Consultant',
      'I am an Accountant'
    ],
    privacyPrefix: 'I confirm that I have read the ',
    privacyLink: 'Privacy Policy',
    privacySuffix: ' of Nerva.',
    submit: 'Continue',
    sideTitleLead: 'Save time and resources for your business ',
    sideTitleHighlight: 'with AI',
    cards: [
      {
        icon: 'public/assets/icons/hiw-all-in-one.svg',
        title: 'Everything in one place',
        desc: 'Cash flow, invoices, deadlines, and payments all in one place. No more paper or spreadsheets.'
      },
      {
        icon: 'public/assets/icons/hiw-security.svg',
        title: 'Your data is safe',
        desc: 'Our servers are protected and located in Europe. Over 100 integrated banks and more than 5,000 clients.'
      },
      {
        icon: 'public/assets/icons/hiw-time.svg',
        title: '5 to 8 hours saved every week',
        desc: 'AI handles the heavy lifting for you while you stay in full control.'
      }
    ]
  },
  pt: {
    title: 'Experimente a Nerva em poucos cliques',
    sub: 'Introduza os seus dados para pedir um teste gratuito. Não precisa de cartão de crédito para começar.',
    emailLabel: 'Email profissional *',
    emailPlaceholder: 'nome@empresa.pt',
    phoneLabel: 'Telemóvel profissional *',
    phonePrefix: '+39',
    phonePlaceholder: '333 000 0000',
    needLabel: 'Que tipo de solução procura? *',
    needPlaceholder: 'Selecione uma solução',
    needs: [
      'Para Particular',
      'Para Empresa',
      'Sou Consultor',
      'Sou Contabilista'
    ],
    privacyPrefix: 'Confirmo que tomei conhecimento da ',
    privacyLink: 'política de Privacidade',
    privacySuffix: ' da Nerva.',
    submit: 'Continuar',
    sideTitleLead: 'Liberte tempo e recursos para a sua empresa ',
    sideTitleHighlight: 'com a IA',
    cards: [
      {
        icon: 'public/assets/icons/hiw-all-in-one.svg',
        title: 'Tudo num único lugar',
        desc: 'Tesouraria, faturas, prazos e pagamentos num único lugar. Sem papel nem folhas de cálculo.'
      },
      {
        icon: 'public/assets/icons/hiw-security.svg',
        title: 'Os seus dados estão seguros',
        desc: 'Os nossos servidores são protegidos e estão localizados na Europa. Mais de 100 bancos integrados e mais de 5.000 clientes.'
      },
      {
        icon: 'public/assets/icons/hiw-time.svg',
        title: '5 a 8 horas poupadas por semana',
        desc: 'A IA trata do trabalho por si, enquanto mantém sempre o controlo.'
      }
    ]
  }
};

export default function HowItWorksPage() {
  const { lang } = useSite();
  const d = CONTENT[lang] || CONTENT.it;

  return (
    <main className="hiw-page">
      <div className="hiw-split">
        <section className="hiw-left">
          <div className="hiw-form-wrap">
            <h1>{d.title}</h1>
            <p className="hiw-sub">{d.sub}</p>

            <form className="hiw-form" action="/demo/">
              <div className="hiw-field">
                <label htmlFor="hiw-email">{d.emailLabel}</label>
                <input id="hiw-email" type="email" placeholder={d.emailPlaceholder} required />
              </div>

              <div className="hiw-field">
                <label htmlFor="hiw-phone">{d.phoneLabel}</label>
                <div className="hiw-phone-box">
                  <span className="hiw-prefix">{d.phonePrefix}</span>
                  <input id="hiw-phone" type="tel" placeholder={d.phonePlaceholder} required />
                </div>
              </div>

              <div className="hiw-field">
                <label htmlFor="hiw-need">{d.needLabel}</label>
                <select id="hiw-need" defaultValue="" required>
                  <option value="" disabled>
                    {d.needPlaceholder}
                  </option>
                  {d.needs.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              <div className="hiw-consent-row">
                <input id="hiw-privacy" type="checkbox" required />
                <label htmlFor="hiw-privacy" className="hiw-consent-text">
                  {d.privacyPrefix}
                  <Link href="/privacy-policy/">{d.privacyLink}</Link>
                  {d.privacySuffix}
                </label>
              </div>

              <button type="submit" className="hiw-submit">
                {d.submit}
              </button>
            </form>
          </div>
        </section>

        <aside className="hiw-right">
          <div className="hiw-right-inner">
            <h2>
              {d.sideTitleLead}
              <span className="hiw-accent">{d.sideTitleHighlight}</span>
            </h2>

            <div className="hiw-benefit-list">
              {d.cards.map((card) => (
                <article className="hiw-benefit-card" key={card.title}>
                  <div className="hiw-icon-slot" aria-hidden="true">
                    <span>{card.icon}</span>
                  </div>
                  <div className="hiw-benefit-copy">
                    <h3>{card.title}</h3>
                    <p>{card.desc}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
