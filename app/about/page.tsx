'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function AboutPage() {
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
            Company
          </p>
          <h1 className="text-[clamp(36px,5vw,56px)] font-black tracking-[-1.5px] leading-[1.05] mb-[16px]" style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}>
            About Blackbox.
          </h1>
          <p className="text-[16px] font-light" style={{ color: 'var(--t2)' }}>
            Freelance engineering, open-source development, and lightning-fast digital tools.
          </p>
        </div>

        <div className="flex flex-col gap-[32px] text-[16px] font-light leading-[1.7]" style={{ color: 'var(--t2)' }}>
          <div>
            <h2 className="text-[24px] font-bold mb-[12px] tracking-[-0.5px]" style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}>
              Who We Are
            </h2>
            <p>
              Morpho is proudly built and maintained by <strong>Blackbox</strong>, an independent freelance engineering company. We specialize in building fast, secure, and user-centric applications across web and mobile platforms.
            </p>
          </div>

          <div>
            <h2 className="text-[24px] font-bold mb-[12px] tracking-[-0.5px]" style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}>
              Freelance Inquiries
            </h2>
            <p className="mb-[12px]">
              We are currently accepting new clients for freelance development projects. Whether you need a sleek Next.js web application or a robust native mobile app, Blackbox can help bring your vision to life.
            </p>
            <p>
              Get in touch with us at:{' '}
              <Link
                href="mailto:theblue.locks@gmail.com"
                className="font-medium underline transition-opacity hover:opacity-70"
                style={{ color: 'var(--ac)' }}
              >
                theblue.locks@gmail.com
              </Link>
            </p>
          </div>

          <div>
            <h2 className="text-[24px] font-bold mb-[12px] tracking-[-0.5px]" style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}>
              Open Source & GitHub
            </h2>
            <p className="mb-[12px]">
              We believe in giving back to the developer community. We have a heavy focus on Android development and maintain several open-source Android projects.
            </p>
            <p>
              Developers are always welcome to explore our codebases, submit PRs, and contribute to our ongoing work. Check out our repositories on GitHub at:{' '}
              <Link
                href="https://github.com/thezayin"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium underline transition-opacity hover:opacity-70"
                style={{ color: 'var(--ac)' }}
              >
                @thezayin
              </Link>
            </p>
          </div>

          <div>
            <h2 className="text-[24px] font-bold mb-[12px] tracking-[-0.5px]" style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}>
              Headquarters
            </h2>
            <p>
              Blackbox<br/>
              97, Glenny Road<br/>
              London IG11 8QG<br/>
              United Kingdom
            </p>
          </div>
        </div>

      </div>
    </main>
  );
}