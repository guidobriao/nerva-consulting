'use client';

import Link from 'next/link';
import { pathFor, Logo } from './Header';

export function FooterCol({title,items}){return <div className="footer-col"><h4>{title}</h4>{items.map(i=><Link href={pathFor(i)} key={i}>{i}</Link>)}</div>}

export default function Footer(){return <footer className="footer">
  <div className="section-shell footer-grid">
    <div className="footer-brand"><Logo light/><p>The platform for business financial management.</p>
      <div className="socials"><span>in</span><span>ig</span><span>fb</span></div>
    </div>
    <FooterCol title="Platform" items={['Pricing','Treasury','Invoicing','Payments','Accounts','Cards','Accountants']}/>
    <FooterCol title="Company" items={['About us','Careers']}/>
    <FooterCol title="Tools" items={['Tools']}/>
    <FooterCol title="Legal" items={['Privacy','Legal notice','Terms & conditions','Cookies']}/>
  </div>
  <div className="section-shell footer-bottom"><span>© 2026 Nerva SH.P.K.</span><span>Remote-first</span></div>
</footer>}
