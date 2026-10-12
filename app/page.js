import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { FaqSection, CTA, ImageSlot } from '@/components/sections';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function Home(){
  const features=[['Invoicing','fatturazione.png'],['Treasury','tesoreria.png'],['Payments','pagamenti.png'],['Reconciliation','riconciliazione.png'],['Categories','categorie.png'],['API integrations','api.png'],['Cards','carte.png'],['Business account','conto.png']];
  return <>
    <Header/>
    <main>
      <section className="hero section-shell">
        <div className="hero-copy">
          <div className="eyebrow">Business financial management</div>
          <h1>More control over your business numbers with AI</h1>
          <p>Invoices, deadlines, payments, accounts, and business cards. Do it all from one place with Nerva SH.P.K..</p>
          <div className="hero-buttons">
            <Link className="button primary" href="/demo/">Try now <ArrowRight size={18}/></Link>
            <Link className="button ghost" href="/demo/">How it works</Link>
          </div>
        </div>
        <div className="hero-visual"><ImageSlot src="hero-platform.png"/><div className="floating-card fc-two">+ €12.480</div></div>
      </section>
      <section className="statement section-shell">
        <h2>We help small and mid-sized businesses simplify financial operations with technology</h2>
        <ImageSlot src="pmi-team.jpg" className="statement-image"/>
      </section>
      <section className="features section-shell">
        <div className="section-heading"><div><div className="eyebrow">The platform</div><h2>What you can do</h2></div><p>Discover the features that help your team save time.</p></div>
        <div className="feature-grid">
          {features.map(([t,img],i)=>
            <Link href={i===0?'/invoicing/':i===1?'/treasury/':i===2?'/payments/':'#'} className={`feature-card ${i<2?'wide':''}`} key={t}>
              <div className="feature-copy"><h3>{t}</h3><p>Automate repetitive work and stay in control of business numbers.</p><span>Learn more <ArrowRight size={16}/></span></div>
              <ImageSlot src={img}/>
            </Link>
          )}
        </div>
      </section>
      <section className="integration section-shell">
        <div>
          <div className="eyebrow light">Connect everything</div>
          <h2>Bank accounts and invoices, finally in one place</h2>
          <p>Bring all your financial data together in a few steps.</p>
          <Link className="button white" href="/treasury/">See how it works</Link>
        </div>
        <ImageSlot src="bank-integration.png"/>
      </section>
      <FaqSection/>
      <CTA/>
    </main>
    <Footer/>
  </>
}
