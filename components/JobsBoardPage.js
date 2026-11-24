'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Logo } from './Header';

const sharedRoleDetails = {
  badges: ['FULL TIME', 'FULLY REMOTE'],
  compensation: '€32,000 – €42,000 gross annual salary, based on experience',
  companyDescription:
    'Nerva is an Italian fintech & AI platform helping SMEs and accounting firms automate invoicing, payments, treasury and accounting in a single workspace.',
  whoWeAreLookingFor:
    'We are looking for someone with strong analytical and organizational skills, able to bridge business, clients and the technical team in building AI and software products. The role works closely with management, contributing to operational project management, requirements definition and delivery coordination.',
  requirements: [
    "Bachelor's degree in Engineering, Economics, Communication or related fields",
    '1–3 years of experience in Business Analysis, Business Development, Project Management, Communication or consulting',
    'Excellent organizational and problem-solving skills',
    'Excellent written and verbal communication skills',
    'Good command of English',
    'Interest in AI, software and digital transformation',
    'Strong proficiency in Excel / Google Sheets',
    'Ability to analyze processes and translate business needs into functional requirements',
    'Autonomy in managing priorities and strong results orientation'
  ],
  responsibilities: [
    'Gathering and formalizing business requirements with clients and stakeholders',
    'Writing functional, operational and communication documentation',
    'Operational coordination between clients, communication and the development team',
    'Project planning, monitoring and progress tracking',
    'Support in defining estimates, quotes and project roadmaps',
    'Analysis of business processes and identification of automation and AI opportunities',
    'Preparing presentations, reports and client materials',
    'Data analysis using Excel, Google Sheets and, when needed, SQL',
    'Managing relationships with strategic clients and supporting delivery activities'
  ],
  niceToHave: [
    'Knowledge of SQL and/or Python',
    'Experience with project management tools (Jira, Notion, Asana or similar)',
    'Experience in startups, software houses or consulting firms',
    'Familiarity with generative AI tools and automations',
    'Interest in Data & AI applied to business'
  ],
  whatWeOffer: [
    'Opportunity to work on real AI projects with real clients',
    'Dynamic, high-responsibility environment',
    'Direct collaboration with management and the technical team',
    'Strong autonomy and professional growth opportunities',
    'Fully remote work'
  ]
};

const openPositions = [
  {
    id: 'business-developer',
    title: 'Business Developer',
    ...sharedRoleDetails
  },
  {
    id: 'project-manager-intern',
    title: 'Project Manager Intern',
    ...sharedRoleDetails
  },
  {
    id: 'business-communication-intern',
    title: 'Business & Communication Intern',
    ...sharedRoleDetails
  }
];

export function OpenPositionsPage() {
  return (
    <main className="jb-page">
      <div className="jb-container">
        <div className="jb-top-nav">
          <Link href="/careers/" className="jb-back" aria-label="Torna a Lavora con noi">←</Link>
          <div className="jb-logo">
            <Logo />
          </div>
          <span />
        </div>

        <div className="jb-hero-block">
          <span className="jb-careers-pill">CAREERS</span>
          <h1 className="jb-hero-title">
            Build the future of business finance <span>with us</span>
          </h1>
        </div>

        <p className="jb-section-kicker">OPEN POSITIONS</p>

        <div className="jb-olivia-list">
          {openPositions.map((job) => (
            <Link
              key={job.id}
              href={`/spontaneous-application/?role=${encodeURIComponent(job.title)}`}
              className="jb-olivia-card"
            >
              <div className="jb-olivia-card-top">
                <div className="jb-badges">
                  {job.badges.map((b) => (
                    <span className="jb-badge" key={b}>{b}</span>
                  ))}
                </div>
                <span className="jb-learn-more">LEARN MORE →</span>
              </div>
              <h2>{job.title}</h2>
              <p className="jb-olivia-comp">{job.compensation}</p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}

export function SpontaneousApplicationPage({ searchParams = {} }) {
  const matchedJob =
    openPositions.find((p) => p.title.toLowerCase() === (searchParams.role || '').toLowerCase()) ||
    openPositions[0];

  const [tab, setTab] = useState('overview');
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    nome: '',
    cognome: '',
    email: '',
    cvName: '',
    whyNerva: ''
  });

  function handleSubmit(e) {
    e.preventDefault();
    if (!form.nome.trim() || !form.cognome.trim() || !form.email.trim()) return;
    setSubmitted(true);
  }

  return (
    <main className="jb-page">
      <div className="jb-container">
        <div className="jb-detail-top">
          <Link href="/open-positions/" className="jb-all-positions">
            &lt; ALL POSITIONS
          </Link>
          <div className="jb-logo">
            <Logo />
          </div>
          <span />
        </div>

        <div className="jb-badges">
          {matchedJob.badges.map((b) => (
            <span className="jb-badge" key={b}>{b}</span>
          ))}
        </div>

        <h1 className="jb-detail-title">{matchedJob.title}</h1>
        <p className="jb-detail-comp">{matchedJob.compensation}</p>

        <div className="jb-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'overview'}
            className={`jb-tab ${tab === 'overview' ? 'is-active' : ''}`}
            onClick={() => setTab('overview')}
          >
            Role Details
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'application'}
            className={`jb-tab ${tab === 'application' ? 'is-active' : ''}`}
            onClick={() => setTab('application')}
          >
            Apply Now
          </button>
        </div>

        {tab === 'overview' ? (
          <div className="jb-detail-body">
            <h3>Company description</h3>
            <p>{matchedJob.companyDescription}</p>

            <h3>Who we&apos;re looking for</h3>
            <p>{matchedJob.whoWeAreLookingFor}</p>

            <h3>Requirements</h3>
            <ul>
              {matchedJob.requirements.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3>Responsibilities</h3>
            <ul>
              {matchedJob.responsibilities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3>Nice to have</h3>
            <ul>
              {matchedJob.niceToHave.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <h3>What we offer</h3>
            <ul>
              {matchedJob.whatWeOffer.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>

            <button
              type="button"
              className="jb-apply-btn"
              onClick={() => {
                setTab('application');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
            >
              Apply for this position
            </button>
          </div>
        ) : submitted ? (
          <div className="jb-submitted-card">
            <h3>Application submitted!</h3>
            <p>
              Thank you <strong>{form.nome} {form.cognome}</strong>, we received your application for{' '}
              <strong>{matchedJob.title}</strong>.
            </p>
            <Link href="/open-positions/" className="jb-apply-btn jb-apply-btn-inline">
              Back to Open Positions
            </Link>
          </div>
        ) : (
          <form className="jb-form" onSubmit={handleSubmit}>
            <label className="jb-field">
              <span>First name<em className="jb-req">*</em></span>
              <input
                type="text"
                required
                placeholder="Type here..."
                value={form.nome}
                onChange={(e) => setForm({ ...form, nome: e.target.value })}
              />
            </label>

            <label className="jb-field">
              <span>Last name<em className="jb-req">*</em></span>
              <input
                type="text"
                required
                placeholder="Type here..."
                value={form.cognome}
                onChange={(e) => setForm({ ...form, cognome: e.target.value })}
              />
            </label>

            <label className="jb-field">
              <span>Email<em className="jb-req">*</em></span>
              <input
                type="email"
                required
                placeholder="hello@example.com..."
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
            </label>

            <div className="jb-field">
              <span>Resume / CV<em className="jb-req">*</em></span>
              <label className="jb-dropzone">
                <span className="jb-upload-pill">📎 Upload File</span>
                <span>{form.cvName || 'or drag and drop here'}</span>
                <input
                  type="file"
                  accept=".pdf,.doc,.docx"
                  hidden
                  onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) setForm({ ...form, cvName: file.name });
                  }}
                />
              </label>
            </div>

            <label className="jb-field">
              <span>Why would you like to join Nerva?<em className="jb-req">*</em></span>
              <textarea
                required
                rows={4}
                placeholder="Type here..."
                value={form.whyNerva}
                onChange={(e) => setForm({ ...form, whyNerva: e.target.value })}
              />
            </label>

            <div className="jb-form-footer">
              <button type="submit" className="jb-apply-btn">
                Submit Application ✈
              </button>
            </div>
          </form>
        )}
      </div>
    </main>
  );
}
