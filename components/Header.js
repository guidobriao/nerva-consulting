'use client';

import { useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import Link from 'next/link';

export const routes = {
  'Tesoreria': '/treasury/',
  'Pagamenti': '/payments/',
  'Conti Aziendali': '/accounts/',
  'Fatturazione': '/invoicing/',
  'Carte Aziendali': '/cards/',
  'Apertura nuova azienda': '/company-setup/',
  'Agente AI': '/perla/',
  'Per i commercialisti': '/accountants/',
  'Consulting': '/consulting/',
  'Pricing': '/pricing/',
  'About us': '/about-us/',
  'Careers': '/careers/',
  'Blog': '/blog/',
  'Tools': '/tools/'
};

export const navGroups = {
  'Features': [
    'Tesoreria',
    'Pagamenti',
    'Conti Aziendali',
    'Fatturazione',
    'Carte Aziendali',
    'Apertura nuova azienda',
    'Agente AI',
    'Per i commercialisti',
    'Consulting'
  ]
};

export const mainNav = ['Pricing', 'About us', 'Careers', 'Blog', 'Tools'];

export function pathFor(label) {
  return routes[label] || '#';
}

export function Logo({ light = false }) {
  return (
    <img
      className="brand-logo"
      src={light ? '/assets/logo/logo-light.png' : '/assets/logo/logo-dark.png'}
      alt="Nerva SH.P.K."
    />
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <header className="header">
        <Link href="/" className="brand">
          <Logo />
        </Link>
        <nav className="desktop-nav">
          {Object.entries(navGroups).map(([label, items]) => (
            <div className="nav-dropdown" key={label}>
              <button type="button">
                {label}
                <ChevronDown size={15} />
              </button>
              <div className="dropdown-panel">
                {items.map((i) => (
                  <Link key={i} href={pathFor(i)} onClick={() => setOpen(false)}>
                    {i}
                  </Link>
                ))}
              </div>
            </div>
          ))}
          {mainNav.map((i) => (
            <Link key={i} href={pathFor(i)}>
              {i}
            </Link>
          ))}
        </nav>
        <div className="header-actions">
          <a className="login" href="https://app.nerva.com">
            Accedi
          </a>
          <Link className="button primary small" href="/demo/">
            Prova ora
          </Link>
        </div>
        <button
          type="button"
          className="mobile-toggle"
          aria-label="Apri menu"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </header>
      {open && (
        <div className="mobile-menu">
          {Object.entries(navGroups).map(([label, items]) => (
            <div key={label}>
              <strong>{label}</strong>
              {items.map((i) => (
                <Link key={i} href={pathFor(i)} onClick={() => setOpen(false)}>
                  {i}
                </Link>
              ))}
            </div>
          ))}
          {mainNav.map((i) => (
            <Link key={i} href={pathFor(i)} onClick={() => setOpen(false)}>
              {i}
            </Link>
          ))}
          <a href="https://app.nerva.com">Accedi</a>
          <Link className="button primary" href="/demo/" onClick={() => setOpen(false)}>
            Prova ora
          </Link>
        </div>
      )}
    </>
  );
}
