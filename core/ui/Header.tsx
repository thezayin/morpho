'use client';

import Link from 'next/link';
import { useState } from 'react';
import { strings } from '../strings/en';
import { useTheme } from '../theme/useTheme';

export function Header() {
  const { isDark, toggle } = useTheme();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: strings.nav.links.features, href: '/#features' },
    { label: strings.nav.links.formats, href: '/#formats' },
    { label: strings.nav.links.howItWorks, href: '/#how' },
    { label: strings.nav.links.faq, href: '/#faq' },
  ];

  return (
    <header>
      <nav>
        {/* Logo */}
        <Link href="/" className="logo" aria-label="Morpho — go to homepage">
          {strings.nav.logo}
          <span className="logo-dot" aria-hidden="true" />
        </Link>

        {/* Desktop navigation links */}
        <ul className="nav-links" role="list">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a href={link.href}>
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Right side — theme toggle and mobile menu */}
        <div className="nav-right">
          {/* Theme toggle button */}
          <button
            className="th-btn-circle"
            onClick={toggle}
            aria-label={
              isDark
                ? strings.nav.themeToggle.toLight
                : strings.nav.themeToggle.toDark
            }
            title={
              isDark
                ? strings.nav.themeToggle.toLight
                : strings.nav.themeToggle.toDark
            }
          >
            <span className="th-icon" aria-hidden="true">
              {isDark ? '☀' : '☾'}
            </span>
          </button>

          {/* Mobile menu button — hidden on desktop via CSS */}
          <button
            className="mobile-menu-btn"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav"
            aria-label="Toggle navigation menu"
            style={{ display: 'none' }}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {mobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </>
              ) : (
                <>
                  <line x1="3" y1="6" x2="21" y2="6" />
                  <line x1="3" y1="12" x2="21" y2="12" />
                  <line x1="3" y1="18" x2="21" y2="18" />
                </>
              )}
            </svg>
          </button>
        </div>
      </nav>

      {/* Mobile navigation menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav"
          role="navigation"
          aria-label="Mobile navigation"
          style={{
            borderTop: '1px solid var(--br)',
            padding: '12px 28px 20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '4px',
          }}
        >
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              style={{
                padding: '10px 12px',
                fontSize: '15px',
                color: 'var(--t2)',
                textDecoration: 'none',
                borderRadius: 'var(--r1)',
                transition: 'color 0.2s, background 0.2s',
              }}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}