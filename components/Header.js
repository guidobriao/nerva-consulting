'use client';

import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { Suspense } from 'react';
import { usePathname } from 'next/navigation';
import { ALL_PAGES, LANGUAGES, useSite } from './SiteProvider';

export const routes = {
  Tesoreria: '/treasury/',
  Fatturazione: '/invoicing/',
  Conti: '/accounts/',
  Carte: '/cards/',
  Pagamenti: '/payments/',
  Commercialisti: '/accountants/',
  Prezzi: '/pricing/',
  'Chi siamo': '/about-us/',
  Risorse: '/tools/',
  'Lavora con noi': '/careers/',
  Consulting: '/consulting/',
  Journey: '/journey/',
};

export function pathFor(label) {
  return routes[label] || '#';
}

export function Logo({ light = false }) {
  return (
    <img
      className="brand-logo"
      src="/assets/logo/logo-light.jpeg"
      alt="Nerva SH.P.K."
    />
  );
}

function HeaderInner() {
  const pathname = usePathname() || '';
  const { lang, changeLang, currentFlag, t } = useSite();
  const [langOpen, setLangOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastY = useRef(0);
  const dropdownRef = useRef(null);

  useEffect(() => {
    setDropdownOpen(false);
    setLangOpen(false);
    setMobileOpen(false);
  }, [pathname]);

  useEffect(() => {
    lastY.current = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setHidden(y > lastY.current && y > 120);
      if (y > lastY.current && y > 40) {
        setDropdownOpen(false);
      }
      lastY.current = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeDropdown = () => {
    setDropdownOpen(false);
    if (
      dropdownRef.current &&
      document.activeElement &&
      dropdownRef.current.contains(document.activeElement)
    ) {
      document.activeElement.blur();
    }
  };

  const labelFor = (p) => p.labels[lang] || p.labels.en;
  const visibleFeatures = ALL_PAGES.filter((p) => p.group === 'features' && p.visible);
  const topAfterFeatures = ALL_PAGES.filter((p) => !p.group && p.key !== 'tools' && p.visible);
  const toolsPage = ALL_PAGES.find((p) => p.key === 'tools' && p.visible);

  return (
    <header className={'header' + (hidden ? ' header-hidden' : '')}>
      <Link href="/" className="brand">
        <Logo />
      </Link>

      <nav className="desktop-nav">
        {visibleFeatures.length === 1 ? (
          <Link href={visibleFeatures[0].path}>{labelFor(visibleFeatures[0])}</Link>
        ) : visibleFeatures.length > 1 ? (
          <div
            ref={dropdownRef}
            className={`nav-dropdown${dropdownOpen ? ' is-open' : ''}`}
            onMouseEnter={() => setDropdownOpen(true)}
            onMouseLeave={closeDropdown}
          >
            <button
              type="button"
              aria-expanded={dropdownOpen}
              onClick={() => setDropdownOpen((o) => !o)}
            >
              {t.features} <ChevronDown size={15} />
            </button>
            <div className="dropdown-panel">
              {visibleFeatures.map((item) => (
                <Link
                  key={item.key}
                  href={item.path}
                  className={
                    pathname.replace(/\/+$/, '') === item.path.replace(/\/+$/, '')
                      ? 'is-active-route'
                      : ''
                  }
                  onClick={closeDropdown}
                >
                  {labelFor(item)}
                </Link>
              ))}
            </div>
          </div>
        ) : null}

        {topAfterFeatures.map((item) => (
          <Link
            key={item.key}
            href={item.path}
            className={
              pathname.replace(/\/+$/, '') === item.path.replace(/\/+$/, '')
                ? 'is-active-route'
                : ''
            }
          >
            {labelFor(item)}
          </Link>
        ))}

        {toolsPage && <Link href={toolsPage.path}>{labelFor(toolsPage)}</Link>}
      </nav>

      <div className="header-actions">
        <div className="lang-picker">
          <button
            type="button"
            className="lang-btn"
            aria-label="Select language"
            onClick={() => setLangOpen((o) => !o)}
          >
            <span className="lang-flag">{currentFlag.flag}</span>
            <ChevronDown size={14} />
          </button>
          {langOpen && (
            <div className="lang-menu">
              {LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  className={`lang-option ${lang === item.code ? 'is-active' : ''}`}
                  onClick={() => {
                    changeLang(item.code);
                    setLangOpen(false);
                  }}
                >
                  <span>{item.flag}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          )}
        </div>

        <a href="https://app.avren.it/login" className="login">
          {t.login}
        </a>
        <Link href="/how-it-works/" className="button small primary">
          {t.getStarted}
        </Link>
      </div>

      <button
        type="button"
        className="mobile-toggle"
        aria-label="Menu"
        onClick={() => setMobileOpen((o) => !o)}
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {mobileOpen && (
        <div className="mobile-menu">
          <div>
            <strong>Language</strong>
            <div className="mobile-lang-row">
              {LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  className={`lang-option ${lang === item.code ? 'is-active' : ''}`}
                  onClick={() => {
                    changeLang(item.code);
                    setMobileOpen(false);
                  }}
                >
                  <span>{item.flag}</span>
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {visibleFeatures.length === 1 ? (
            <Link href={visibleFeatures[0].path} onClick={() => setMobileOpen(false)}>
              {labelFor(visibleFeatures[0])}
            </Link>
          ) : visibleFeatures.length > 1 ? (
            <div>
              <strong>{t.features}</strong>
              {visibleFeatures.map((item) => (
                <Link
                  key={item.key}
                  href={item.path}
                  className={
                    pathname.replace(/\/+$/, '') === item.path.replace(/\/+$/, '')
                      ? 'is-active-route'
                      : ''
                  }
                  onClick={() => setMobileOpen(false)}
                >
                  {labelFor(item)}
                </Link>
              ))}
            </div>
          ) : null}

          {topAfterFeatures.map((item) => (
            <Link
              key={item.key}
              href={item.path}
              className={
                pathname.replace(/\/+$/, '') === item.path.replace(/\/+$/, '')
                  ? 'is-active-route'
                  : ''
              }
              onClick={() => setMobileOpen(false)}
            >
              {labelFor(item)}
            </Link>
          ))}

          {toolsPage && (
            <Link href={toolsPage.path} onClick={() => setMobileOpen(false)}>
              {labelFor(toolsPage)}
            </Link>
          )}
        </div>
      )}
    </header>
  );
}

export default function Header(props) {
  return (
    <Suspense fallback={null}>
      <HeaderInner {...props} />
    </Suspense>
  );
}
