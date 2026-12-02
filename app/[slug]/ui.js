'use client';

import { FaqSection, CTA, ImageSlot } from '@/components/sections';
import { ArrowRight, Sparkles } from 'lucide-react';
import Link from 'next/link';
import { useSite } from '@/components/SiteProvider';

const EDITORIAL_COPY = {
  en: {
    talkToUs: 'Talk to us',
    viewOpenRoles: 'View open roles',
    keyPoints: 'Key points',
    whatYouWillFind: 'What you will find',
    cardDesc: 'A practical principle that guides how we build products and relationships.',
    openRoles: 'Open roles',
    joinTeam: 'Join the team',
    openToWork: 'Open to work',
    hybrid: 'Hybrid',
    remote: 'Remote',
  },
  it: {
    talkToUs: 'Parla con noi',
    viewOpenRoles: 'Vedi le posizioni aperte',
    keyPoints: 'Punti chiave',
    whatYouWillFind: 'Cosa troverai',
    cardDesc: 'Un principio pratico che guida come costruiamo prodotti e relazioni.',
    openRoles: 'Posizioni aperte',
    joinTeam: 'Entra nel team',
    openToWork: 'Posizione aperta',
    hybrid: 'Ibrido',
    remote: 'Da remoto',
  },
  pt: {
    talkToUs: 'Fale connosco',
    viewOpenRoles: 'Ver vagas abertas',
    keyPoints: 'Pontos-chave',
    whatYouWillFind: 'O que vai encontrar',
    cardDesc: 'Um princípio prático que orienta a forma como construímos produtos e relações.',
    openRoles: 'Vagas abertas',
    joinTeam: 'Junte-se à equipa',
    openToWork: 'Vaga aberta',
    hybrid: 'Híbrido',
    remote: 'Remoto',
  },
};

const OPEN_ROLES = [
  'Senior Product Designer',
  'Backend Engineer',
  'Account Executive',
  'Customer Success Manager',
];

export function EditorialPage({ data, career = false }) {
  const { lang } = useSite();
  const c = EDITORIAL_COPY[lang] || EDITORIAL_COPY.en;

  return (
    <main>
      <section className="editorial-hero section-shell">
        <div>
          <div className="eyebrow">{data.eyebrow}</div>
          <h1>{data.title}</h1>
          <p>{data.intro}</p>
          <Link
            className="button primary"
            href={career ? '/open-positions/' : 'https://app.avren.it/login'}
          >
            {career ? c.viewOpenRoles : c.talkToUs} <ArrowRight size={18} />
          </Link>
        </div>
        <ImageSlot src={data.image} />
      </section>
      <section className="editorial-split section-shell">
        {data.sections.map(([t, d]) => (
          <article key={t}>
            <h2>{t}</h2>
            <p>{d}</p>
          </article>
        ))}
      </section>
      <section className="values section-shell">
        <div className="section-heading">
          <h2>{career ? c.whatYouWillFind : c.keyPoints}</h2>
        </div>
        <div className="why-grid">
          {data.cards.map((x) => (
            <article key={x}>
              <Sparkles />
              <h3>{x}</h3>
              <p>{c.cardDesc}</p>
            </article>
          ))}
        </div>
      </section>
      {career && (
        <section id="open-roles" className="jobs section-shell">
          <div>
            <div className="eyebrow">{c.openRoles}</div>
            <h2>{c.joinTeam}</h2>
          </div>
          {OPEN_ROLES.map((x, i) => (
            <Link href="/open-positions/" key={x}>
              <span>
                {x}
                <small>{i % 2 ? c.hybrid : c.remote}</small>
              </span>
              <ArrowRight />
            </Link>
          ))}
        </section>
      )}
      <CTA />
    </main>
  );
}
