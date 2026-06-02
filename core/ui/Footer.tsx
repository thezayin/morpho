'use client';

import Link from 'next/link';
import { APP_VERSION } from '../../config/version';
import { strings } from '../strings/en';

const footerLinks = [
  { label: 'Privacy Policy', href: '/privacy' },
  { label: 'Terms of Service', href: '/terms' },
  { label: 'About', href: '/about' },
  { label: 'Contact', href: '/contact' },
  { label: 'GitHub', href: 'https://github.com', external: true },
];

export function Footer() {
  return (
    <footer>
      <div className="ft-inner">
        {/* Logo */}
        <Link href="/" className="ft-logo" aria-label="Morpho — go to homepage">
          {strings.nav.logo}
          <span className="ft-dot" aria-hidden="true" />
        </Link>

        {/* Footer links */}
        <ul className="ft-links" role="list">
          {footerLinks.map((link) => (
            <li key={link.href}>
              {link.external ? (
        <a        
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${link.label} (opens in new tab)`}
                >
                  {link.label}
                </a>
              ) : (
                <Link href={link.href}>
                  {link.label}
                </Link>
              )}
            </li>
          ))}
        </ul>
      </div>

      {/* Copyright */}
      <p className="ft-copy">
        {strings.footer.copy}
        {' '}
        <span
          style={{
            fontSize: '11px',
            color: 'var(--t3)',
            opacity: 0.5,
          }}
          aria-label={`App version ${APP_VERSION}`}
        >
          v{APP_VERSION}
        </span>
      </p>
    </footer>
  );
}