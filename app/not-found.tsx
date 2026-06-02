import type { Metadata } from 'next';
import Link from 'next/link';
import { strings } from '../core/strings/en';
import { Footer } from '../core/ui/Footer';
import { Header } from '../core/ui/Header';

export const metadata: Metadata = {
  title: '404 — Page Not Found | Morpho',
  description: 'The page you are looking for does not exist.',
  robots: { index: false, follow: false },
};

export default function NotFoundPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--t1)' }}>
      <Header />

      <main
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 'calc(100vh - 200px)',
          padding: '48px 24px',
          textAlign: 'center',
        }}
      >
        {/* Large 404 */}
        <p
          style={{
            fontFamily: 'var(--fh)',
            fontSize: 'clamp(72px, 15vw, 140px)',
            fontWeight: 900,
            color: 'var(--br2)',
            lineHeight: 1,
            letterSpacing: '-4px',
            marginBottom: '24px',
          }}
          aria-hidden="true"
        >
          404
        </p>

        <h1
          style={{
            fontFamily: 'var(--fh)',
            fontSize: 'clamp(24px, 4vw, 36px)',
            fontWeight: 900,
            color: 'var(--t1)',
            letterSpacing: '-0.5px',
            marginBottom: '12px',
          }}
        >
          {strings.notFound.title}
        </h1>

        <p
          style={{
            fontSize: '15px',
            color: 'var(--t2)',
            marginBottom: '36px',
            maxWidth: '360px',
          }}
        >
          {strings.notFound.subtitle}
        </p>

        <Link
          href="/"
          className="cvt-btn"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '8px',
            padding: '13px 28px',
            fontSize: '14px',
            textDecoration: 'none',
            width: 'auto',
          }}
        >
          {strings.notFound.button}
        </Link>
      </main>

      <Footer />
    </div>
  );
}