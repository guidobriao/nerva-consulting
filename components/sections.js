'use client';

import { useState } from 'react';
import { ArrowRight, Plus, Link2, Users, Clock3, BarChart3 } from 'lucide-react';
import Link from 'next/link';

export const commonFaqs=[
  ['What does Nerva do?','Nerva helps small and mid-sized businesses manage cash flow, invoices, payments, deadlines, and financial operations in one place.'],
  ['Who is it for?','It is built for growing businesses that want simpler operations and clearer financial visibility.'],
  ['How does it work?','Connect bank accounts and tax data, centralize financial information, reconcile transactions, manage deadlines, and make payments from one platform.'],
  ['How much does it cost?','Pricing depends on the enabled modules and company size.'],
  ['Can my accountant use it too?','Yes. You can securely share access, documents, notes, and financial data with your accountant.']
];

export function ImageSlot({src,alt='',className=''}){return <div className={`image-slot ${className}`}><img src={`/assets/images/${src}`} alt={alt}/></div>}

export function Faq({q,a}){const[open,setOpen]=useState(false);return <div className={`faq-item ${open?'open':''}`}><button onClick={()=>setOpen(!open)}><span>{q}</span><Plus size={20}/></button><div className="faq-answer"><p>{a}</p></div></div>}

export function FaqSection({items=commonFaqs}){return <section className="faq section-shell"><div className="faq-title"><div className="eyebrow">FAQ</div><h2>Questions?</h2><p>Here are answers to the most common questions.</p></div><div className="faq-list">{items.map(([q,a])=><Faq key={q} q={q} a={a}/>)}</div></section>}

export function CTA({account=false}){return <section className="final-cta section-shell"><div><h2>Free up time for your business</h2><p>{account?'Request your Nerva account in one minute, with no commitment.':'Start managing business finances from one place.'}</p></div><Link className="button white" href="/demo/">{account?'Open account':'Try now'} <ArrowRight size={18}/></Link></section>}

export function Audience(){return <section className="audience section-shell"><h2>Who we serve</h2><div>{[['Microbusinesses','Manage invoices, payments, and deadlines.'],['SMBs','Track key numbers and plan growth.'],['Accountants','Improve efficiency and focus on higher-value advisory work.'],['Teams','Give every stakeholder the right financial context.']].map(([t,d])=><article key={t}><h3>{t}</h3><p>{d}</p><ArrowRight/></article>)}</div></section>}
