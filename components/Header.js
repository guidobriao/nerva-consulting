'use client';

import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import Link from 'next/link';

export const routes = {
  'Treasury':'/treasury/','Invoicing':'/invoicing/','Accounts':'/accounts/','Cards':'/cards/','Payments':'/payments/','Accountants':'/accountants/',
  'Pricing':'/pricing/','Tools':'/tools/','About us':'/about-us/','Careers':'/careers/'
};
export const navGroups = { Features:['Treasury','Invoicing','Accounts','Cards','Payments','Accountants'] };
export const mainNav = ['Pricing','Tools','About us','Careers'];

export function pathFor(label){return routes[label]||'#'}

export function Logo({light=false}){return <img className="brand-logo" src={light?'/assets/logo/logo-light.png':'/assets/logo/logo-dark.png'} alt="Nerva SH.P.K."/>}

export default function Header(){
  const [open,setOpen]=useState(false);
  return <>
    <header className="header">
      <Link href="/" className="brand"><Logo/></Link>
      <nav className="desktop-nav">
        {Object.entries(navGroups).map(([label,items])=>
          <div className="nav-dropdown" key={label}>
            <button>{label}<ChevronDown size={15}/></button>
            <div className="dropdown-panel">{items.map(i=><Link key={i} href={pathFor(i)}>{i}</Link>)}</div>
          </div>
        )}
        {mainNav.map(i=><Link key={i} href={pathFor(i)}>{i}</Link>)}
      </nav>
      <div className="header-actions">
        <a className="login" href="https://app.nerva.com">Login</a>
        <Link className="button primary small" href="/demo/">Try now</Link>
      </div>
      <button className="mobile-toggle" onClick={()=>setOpen(!open)}>{open?<X/>:<Menu/>}</button>
    </header>
    {open&&<div className="mobile-menu">
      {Object.entries(navGroups).map(([label,items])=><div key={label}><strong>{label}</strong>{items.map(i=><Link key={i} href={pathFor(i)}>{i}</Link>)}</div>)}
      {mainNav.map(i=><Link key={i} href={pathFor(i)}>{i}</Link>)}
      <a href="https://app.nerva.com">Login</a>
      <Link className="button primary" href="/demo/">Try now</Link>
    </div>}
  </>
}
