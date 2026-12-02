'use client';

import { useState } from 'react';
import { ArrowRight, Plus } from 'lucide-react';
import Link from 'next/link';
import { useSite } from './SiteProvider';

export const FAQS = {
  en: [
    ['What does Nerva do?', 'Nerva helps small and medium-sized businesses manage cash, invoices, payments, deadlines, and financial operations in a single place.'],
    ['Who is it for?', 'It is designed for growing companies that want simpler operations and a clearer financial picture.'],
    ['How does it work?', 'You connect bank accounts and tax data, centralize financial information, reconcile transactions, manage deadlines, and pay from a single platform.'],
    ['How much does it cost?', 'Pricing depends on the active modules and the size of the company.'],
    ['Can I share it with my accountant?', 'Yes. You can securely share access, documents, notes, and financial data with your accountant.'],
  ],
  it: [
    ['Cosa fa Nerva?', 'Nerva aiuta le piccole e medie imprese a gestire cassa, fatture, pagamenti, scadenze e operazioni finanziarie in un unico posto.'],
    ['Per chi è?', 'È pensata per imprese in crescita che vogliono operazioni più semplici e una visione finanziaria più chiara.'],
    ['Come funziona?', 'Colleghi conti bancari e dati fiscali, centralizzi le informazioni finanziarie, riconcili le transazioni, gestisci le scadenze e paghi da un\u2019unica piattaforma.'],
    ['Quanto costa?', 'Il prezzo dipende dai moduli attivi e dalla dimensione dell\u2019azienda.'],
    ['Posso condividerla con il mio commercialista?', 'Sì. Puoi condividere in sicurezza accessi, documenti, note e dati finanziari con il tuo commercialista.'],
  ],
  pt: [
    ['O que faz a Nerva?', 'A Nerva ajuda pequenas e médias empresas a gerir tesouraria, faturas, pagamentos, vencimentos e operações financeiras num único lugar.'],
    ['Para quem é?', 'Foi pensada para empresas em crescimento que querem operações mais simples e uma visão financeira mais clara.'],
    ['Como funciona?', 'Liga contas bancárias e dados fiscais, centraliza a informação financeira, reconcilia transações, gere vencimentos e paga a partir de uma única plataforma.'],
    ['Quanto custa?', 'O preço depende dos módulos ativos e da dimensão da empresa.'],
    ['Posso partilhá-la com o meu contabilista?', 'Sim. Pode partilhar acessos, documentos, notas e dados financeiros com o seu contabilista em segurança.'],
  ],
};

const SECTION_COPY = {
  en: {
    faqTitle: 'Questions?',
    faqSubtitle: 'Here are the answers to the most frequent questions.',
    ctaTitle: 'Free up time for your business',
    ctaAccount: 'Request the Nerva account in one minute, with no commitment.',
    ctaDefault: 'Start managing your company finances from a single place.',
    ctaAccountLabel: 'Open account',
    ctaDefaultLabel: 'Try it now',
    audienceTitle: 'Who we serve',
    audienceCards: [
      ['Micro-businesses', 'Manage invoices, payments, and deadlines.'],
      ['SMEs', 'Track key numbers and plan growth.'],
      ['Accountants', 'More efficiency and more focus on advisory.'],
      ['Teams', 'Give everyone the right financial context.'],
    ],
  },
  it: {
    faqTitle: 'Domande?',
    faqSubtitle: 'Ecco le risposte alle domande più frequenti.',
    ctaTitle: 'Libera tempo per la tua impresa',
    ctaAccount: 'Richiedi il conto Nerva in un minuto, senza impegno.',
    ctaDefault: 'Inizia a gestire le finanze aziendali da un unico posto.',
    ctaAccountLabel: 'Apri conto',
    ctaDefaultLabel: 'Prova ora',
    audienceTitle: 'A chi ci rivolgiamo',
    audienceCards: [
      ['Microimprese', 'Gestisci fatture, pagamenti e scadenze.'],
      ['PMI', 'Monitora i numeri chiave e pianifica la crescita.'],
      ['Commercialisti', 'Maggior efficienza e più focus sulla consulenza.'],
      ['Team', 'Dai a ogni figura il contesto finanziario giusto.'],
    ],
  },
  pt: {
    faqTitle: 'Perguntas?',
    faqSubtitle: 'Aqui estão as respostas às perguntas mais frequentes.',
    ctaTitle: 'Liberte tempo para a sua empresa',
    ctaAccount: 'Peça a conta Nerva em um minuto, sem compromisso.',
    ctaDefault: 'Comece a gerir as finanças da empresa num único lugar.',
    ctaAccountLabel: 'Abrir conta',
    ctaDefaultLabel: 'Experimentar agora',
    audienceTitle: 'A quem nos dirigimos',
    audienceCards: [
      ['Microempresas', 'Gira faturas, pagamentos e vencimentos.'],
      ['PME', 'Acompanhe os números-chave e planeie o crescimento.'],
      ['Contabilistas', 'Mais eficiência e mais foco na consultoria.'],
      ['Equipas', 'Dê a cada função o contexto financeiro certo.'],
    ],
  },
};

export const commonFaqs = FAQS.en;

export function ImageSlot({src,alt='',className=''}){return <div className={`image-slot ${className}`}><span>public/assets/images/{src}</span></div>}

export function Faq({q,a}){const[open,setOpen]=useState(false);return <div className={`faq-item ${open?'open':''}`}><button onClick={()=>setOpen(!open)}><span>{q}</span><Plus size={20}/></button><div className="faq-answer"><p>{a}</p></div></div>}

export function FaqSection({items}){
  const{lang}=useSite();
  const c=SECTION_COPY[lang]||SECTION_COPY.en;
  const faqs=items||FAQS[lang]||FAQS.en;
  return <section className="faq section-shell"><div className="faq-title"><div className="eyebrow">FAQ</div><h2>{c.faqTitle}</h2><p>{c.faqSubtitle}</p></div><div className="faq-list">{faqs.map(([q,a])=><Faq key={q} q={q} a={a}/>)}</div></section>
}

export function CTA({account=false}){
  const{lang}=useSite();
  const c=SECTION_COPY[lang]||SECTION_COPY.en;
  return <section className="final-cta section-shell"><div><h2>{c.ctaTitle}</h2><p>{account?c.ctaAccount:c.ctaDefault}</p></div><Link className="button white" href="https://app.avren.it/login">{account?c.ctaAccountLabel:c.ctaDefaultLabel} <ArrowRight size={18}/></Link></section>
}

export function Audience(){
  const{lang}=useSite();
  const c=SECTION_COPY[lang]||SECTION_COPY.en;
  return <section className="audience section-shell"><h2>{c.audienceTitle}</h2><div>{c.audienceCards.map(([t,d])=><article key={t}><h3>{t}</h3><p>{d}</p><ArrowRight/></article>)}</div></section>
}
