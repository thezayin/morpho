'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

export function Header() {
  const [isLight, setIsLight] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // 1. Read memory on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem('morphoTheme');
    if (savedTheme === 'dark') {
      setIsLight(false);
    }
  }, []);

  // 2. Write to memory on toggle
  useEffect(() => {
    if (isLight) {
      document.body.classList.add('lt');
      localStorage.setItem('morphoTheme', 'light');
    } else {
      document.body.classList.remove('lt');
      localStorage.setItem('morphoTheme', 'dark');
    }
  }, [isLight]);

  return (
    <header style={{ backdropFilter: 'blur(70px)', WebkitBackdropFilter: 'blur(70px)', position: 'relative', zIndex: 50 }}>
      <nav>
        {/* LOGO ON FAR LEFT (Closes mobile menu if clicked) */}
        <Link href="/" className="logo" onClick={() => setIsMobileMenuOpen(false)}>
          Morpho <span className="logo-dot"></span>
        </Link>

        {/* EVERYTHING ELSE GROUPED ON FAR RIGHT */}
        <div className="nav-right" style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          
          {/* DESKTOP LINKS (Hidden on mobile via CSS) */}
          <ul className="nav-links">
            <li><Link href="/#features">Features</Link></li>
            <li><Link href="/#formats">Formats</Link></li>
            <li><Link href="/#how">How it works</Link></li>
            <li><Link href="/#faq">FAQ</Link></li>
            <li><Link href="/more">More from us</Link></li>
          </ul>

          {/* THEME TOGGLE */}
          <button 
            className="th-btn-circle" 
            onClick={() => setIsLight(!isLight)}
            aria-label="Toggle theme"
          >
            <span className="th-icon">{isLight ? '☾' : '☀'}</span>
          </button>

          {/* HAMBURGER BUTTON (Only visible on mobile via CSS) */}
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            style={{ 
              display: 'none', 
              background: 'transparent', 
              border: 'none', 
              color: 'var(--t1)', 
              cursor: 'pointer',
              padding: '6px'
            }}
          >
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
              {/* If menu is open, show an 'X'. If closed, show '☰' */}
              {isMobileMenuOpen ? (
                <>
                  <line x1="18" y1="6" x2="6" y2="18"/>
                  <line x1="6" y1="6" x2="18" y2="18"/>
                </>
              ) : (
                <>
                  <line x1="3" y1="12" x2="21" y2="12"/>
                  <line x1="3" y1="6" x2="21" y2="6"/>
                  <line x1="3" y1="18" x2="21" y2="18"/>
                </>
              )}
            </svg>
          </button>
          
        </div>
      </nav>

      {/* MOBILE DROPDOWN MENU */}
      {isMobileMenuOpen && (
        <div 
          style={{
            position: 'absolute',
            top: '100%',
            left: 0,
            width: '100%',
            backgroundColor: 'var(--bg)',
            borderBottom: '1px solid var(--br2)',
            padding: '24px 28px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            boxShadow: '0 10px 40px rgba(0,0,0,0.1)'
          }}
        >
          <Link href="/#features" onClick={() => setIsMobileMenuOpen(false)} style={{ color: 'var(--t1)', textDecoration: 'none', fontWeight: 600, fontSize: '18px' }}>Features</Link>
          <Link href="/#formats" onClick={() => setIsMobileMenuOpen(false)} style={{ color: 'var(--t1)', textDecoration: 'none', fontWeight: 600, fontSize: '18px' }}>Formats</Link>
          <Link href="/#how" onClick={() => setIsMobileMenuOpen(false)} style={{ color: 'var(--t1)', textDecoration: 'none', fontWeight: 600, fontSize: '18px' }}>How it works</Link>
          <Link href="/#faq" onClick={() => setIsMobileMenuOpen(false)} style={{ color: 'var(--t1)', textDecoration: 'none', fontWeight: 600, fontSize: '18px' }}>FAQ</Link>
          <Link href="/more" onClick={() => setIsMobileMenuOpen(false)} style={{ color: 'var(--ac)', textDecoration: 'none', fontWeight: 700, fontSize: '18px' }}>More from us &rarr;</Link>
        </div>
      )}
    </header>
  );
}