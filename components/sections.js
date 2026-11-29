'use client';

import { useState } from 'react';
import { ArrowRight, Plus, Link2, Users, Clock3, BarChart3 } from 'lucide-react';
import Link from 'next/link';

export const commonFaqs=[
  ['Cosa fa Nerva?','Nerva aiuta le piccole e medie imprese a gestire cassa, fatture, pagamenti, scadenze e operazioni finanziarie in un unico posto.'],
  ['Per chi è?','È pensata per imprese in crescita che vogliono operazioni più semplici e una visione finanziaria più chiara.'],
  ['Come funziona?','Colleghi conti bancari e dati fiscali, centralizzi le informazioni finanziarie, riconcili le transazioni, gestisci le scadenze e paghi da un\u2019unica piattaforma.'],
  ['Quanto costa?','Il prezzo dipende dai moduli attivi e dalla dimensione dell\u2019azienda.'],
  ['Posso condividerla con il mio commercialista?','Sì. Puoi condividere in sicurezza accessi, documenti, note e dati finanziari con il tuo commercialista.']
];

export function ImageSlot({src,alt='',className=''}){return <div className={`image-slot ${className}`}><span>public/assets/images/{src}</span></div>}

export function Faq({q,a}){const[open,setOpen]=useState(false);return <div className={`faq-item ${open?'open':''}`}><button onClick={()=>setOpen(!open)}><span>{q}</span><Plus size={20}/></button><div className="faq-answer"><p>{a}</p></div></div>}

export function FaqSection({items=commonFaqs}){return <section className="faq section-shell"><div className="faq-title"><div className="eyebrow">FAQ</div><h2>Domande?</h2><p>Ecco le risposte alle domande più frequenti.</p></div><div className="faq-list">{items.map(([q,a])=><Faq key={q} q={q} a={a}/>)}</div></section>}

export function CTA({account=false}){return <section className="final-cta section-shell"><div><h2>Libera tempo per la tua impresa</h2><p>{account?'Richiedi il conto Nerva in un minuto, senza impegno.':'Inizia a gestire le finanze aziendali da un unico posto.'}</p></div><Link className="button white" href="https://app.avren.it/login">{account?'Apri conto':'Prova ora'} <ArrowRight size={18}/></Link></section>}

export function Audience(){return <section className="audience section-shell"><h2>A chi ci rivolgiamo</h2><div>{[['Microimprese','Gestisci fatture, pagamenti e scadenze.'],['PMI','Monitora i numeri chiave e pianifica la crescita.'],['Commercialisti','Maggior efficienza e più focus sulla consulenza.'],['Team','Dai a ogni figura il contesto finanziario giusto.']].map(([t,d])=><article key={t}><h3>{t}</h3><p>{d}</p><ArrowRight/></article>)}</div></section>}
