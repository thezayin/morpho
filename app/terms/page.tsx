'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function TermsOfServicePage() {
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
          <Link href="/" className="flex items-center gap-[6px] px-[14px] py-[7px] rounded-[100px] text-[12px] font-medium transition-all duration-200 hover:opacity-80 no-underline" style={{ backgroundColor: 'var(--sf)', border: '1px solid var(--br2)', color: 'var(--t2)', fontFamily: 'var(--fb)' }}>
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
            Terms of Service
          </h1>
          <p className="text-[16px] font-light" style={{ color: 'var(--t2)' }}>
            Last updated: May 2026
          </p>
        </div>

        <div className="flex flex-col gap-[24px] text-[16px] font-light leading-[1.7]" style={{ color: 'var(--t2)' }}>
          <div>
            <h2 className="text-[24px] font-bold mb-[12px] tracking-[-0.5px]" style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}>
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing and using Morpho (&quot;the Service&quot;), you accept and agree to be bound by the terms and provision of this agreement. If you do not agree to abide by these terms, please do not use this service.
            </p>
          </div>

          <div>
            <h2 className="text-[24px] font-bold mb-[12px] tracking-[-0.5px]" style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}>
              2. Nature of the Service
            </h2>
            <p>
              Morpho provides a browser-based client-side image conversion tool. All processing is executed locally on your device&apos;s hardware. We do not provide cloud storage, backup services, or image hosting. You are solely responsible for saving and managing your converted files before closing the browser tab.
            </p>
          </div>

          <div>
            <h2 className="text-[24px] font-bold mb-[12px] tracking-[-0.5px]" style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}>
              3. User Content & Intellectual Property
            </h2>
            <p className="mb-[12px]">
              You retain all rights, ownership, and intellectual property claims to any images you process using Morpho. Because files are never uploaded to our servers, we claim no rights, licenses, or access to your content.
            </p>
            <p>
              You agree not to use the Service to process illegal material. While we cannot monitor your local usage, you bear full legal responsibility for the content you convert using our software interface.
            </p>
          </div>

          <div>
            <h2 className="text-[24px] font-bold mb-[12px] tracking-[-0.5px]" style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}>
              4. Disclaimer of Warranties
            </h2>
            <p>
              The Service is provided &quot;as is&quot; and &quot;as available&quot; without any warranties of any kind, either express or implied. While our algorithms aim for pixel-perfect accuracy, we do not guarantee that the conversions will be error-free or that the output will meet your specific technical requirements. We are not liable for any data loss resulting from browser crashes or processing failures.
            </p>
          </div>
        </div>
     </div>
    </main>
  );
}
