'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function MorePage() {
  const [isLight, setIsLight] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    return localStorage.getItem('morphoTheme') !== 'dark';
  });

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
    <main className="pt-[100px] pb-[120px] relative z-10 min-h-screen">
      <div className="max-w-[800px] mx-auto px-[28px] relative">

        <div className="absolute top-0 left-[28px]">
          <Link
            href="/"
            className="flex items-center gap-[6px] px-[14px] py-[7px] rounded-[100px] text-[12px] font-medium transition-all duration-200 hover:opacity-80 no-underline"
            style={{ backgroundColor: 'var(--sf)', border: '1px solid var(--br2)', color: 'var(--t2)', fontFamily: 'var(--fb)' }}
          >
            <span className="text-[14px] leading-none mb-[2px]">←</span>
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="absolute top-0 right-[28px]">
          <button
            onClick={() => setIsLight(!isLight)}
            className="flex items-center gap-[6px] px-[14px] py-[7px] rounded-[100px] text-[12px] font-medium transition-all duration-200 hover:opacity-80"
            style={{ backgroundColor: 'var(--sf)', border: '1px solid var(--br2)', color: 'var(--t2)', fontFamily: 'var(--fb)' }}
          >
            <span
              className="text-[13px] transition-transform duration-400"
              style={{ transform: isLight ? 'rotate(180deg)' : 'rotate(0deg)' }}
            >
              {isLight ? '☽' : '☀'}
            </span>
            <span>{isLight ? 'Dark mode' : 'Light mode'}</span>
          </button>
        </div>

        <div className="mb-[60px] pt-[60px]">
          <p className="text-[12px] font-medium tracking-[1.5px] uppercase mb-[14px]" style={{ color: 'var(--ac)' }}>
            Ecosystem
          </p>
          <h1 className="text-[clamp(36px,5vw,56px)] font-black tracking-[-1.5px] leading-[1.05] mb-[16px]" style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}>
            More from Blackbox.
          </h1>
          <p className="text-[16px] font-light" style={{ color: 'var(--t2)' }}>
            Building the next generation of local-first tools and open-source applications.
          </p>
        </div>

        <div className="flex flex-col gap-[40px] text-[16px] font-light leading-[1.7]" style={{ color: 'var(--t2)' }}>
          <div>
            <h2 className="text-[24px] font-bold mb-[12px] tracking-[-0.5px]" style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}>
              Upcoming Web Tools
            </h2>
            <p>
              Morpho is just the beginning. We are actively developing a suite of lightning-fast, zero-server web utilities designed to make your workflow seamless and private. As new tools are released, they will be listed right here. Stay tuned.
            </p>
          </div>

          <div className="p-[32px] rounded-[24px]" style={{ backgroundColor: 'var(--sf)', border: '1px solid var(--br2)' }}>
            <h2 className="text-[24px] font-bold mb-[12px] tracking-[-0.5px]" style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}>
              Open Source & Android
            </h2>
            <p className="mb-[20px]">
              While we expand our web ecosystem, our roots run deep in mobile engineering. We maintain a large, active collection of open-source <strong>Android and Kotlin</strong> projects on GitHub.
            </p>
            <p className="mb-[24px]">
              Whether you are looking to integrate one of our libraries, study clean architecture, use our apps, or contribute to the codebase, everything is completely public. We welcome pull requests, bug reports, and forks from the developer community!
            </p>
            <Link
              href="https://github.com/thezayin"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-[10px] px-[24px] py-[14px] rounded-[100px] text-white font-bold text-[15px] transition-all duration-200 hover:-translate-y-[2px] no-underline"
              style={{ backgroundColor: 'var(--ac)', fontFamily: 'var(--fh)' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
                <path fillRule="evenodd" clipRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/>
              </svg>
              Explore our GitHub
            </Link>
          </div>
        </div>

      </div>
    </main>
  );
}