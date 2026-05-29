'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function PrivacyPolicyPage() {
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
            Legal
          </p>
          <h1 className="text-[clamp(36px,5vw,56px)] font-black tracking-[-1.5px] leading-[1.05] mb-[16px]" style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}>
            Privacy Policy
          </h1>
          <p className="text-[16px] font-light" style={{ color: 'var(--t2)' }}>
            Last updated: May 2026
          </p>
        </div>

        <div className="flex flex-col gap-[24px] text-[16px] font-light leading-[1.7]" style={{ color: 'var(--t2)' }}>
          <div>
            <h2 className="text-[24px] font-bold mb-[12px] tracking-[-0.5px]" style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}>
              1. Zero Server Processing
            </h2>
            <p>
              Morpho is built on a strict &quot;local-first&quot; architecture. When you convert an image using our tool, the entire process happens entirely within your web browser using Web APIs. We do not upload, transmit, or store your files on any external servers. It is physically impossible for us to view, save, or access your images.
            </p>
          </div>

          <div>
            <h2 className="text-[24px] font-bold mb-[12px] tracking-[-0.5px]" style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}>
              2. Data Collection
            </h2>
            <p className="mb-[12px]">
              Because Morpho requires no user accounts, we do not collect personal identifying information such as names, email addresses, or payment details.
            </p>
            <p>
              We may collect anonymous, aggregated usage data (such as the number of formats converted globally) strictly for monitoring the performance and reliability of the website. This data contains no file contents or identifiable user metadata.
            </p>
          </div>

          <div>
            <h2 className="text-[24px] font-bold mb-[12px] tracking-[-0.5px]" style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}>
              3. Cookies and Local Storage
            </h2>
            <p>
              We use minimal local browser storage purely to remember your UI preferences, such as whether you prefer Light Mode or Dark Mode. We do not use tracking cookies or third-party advertising scripts that follow you across the web.
            </p>
          </div>

          <div>
            <h2 className="text-[24px] font-bold mb-[12px] tracking-[-0.5px]" style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}>
              4. Contact Us
            </h2>
            <p>
              If you have any questions about this privacy policy or the technical architecture of Morpho, you can contact us securely at privacy@morpho.app.
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}