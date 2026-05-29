'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';

export default function ContactPage() {
const [isLight, setIsLight] = useState<boolean>(() => {
  if (typeof window === 'undefined') return true;
  return localStorage.getItem('morphoTheme') !== 'dark';
});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  // Read saved preference on mount
useEffect(() => {
  if (isLight) {
    document.body.classList.add('lt');
    localStorage.setItem('morphoTheme', 'light');
  } else {
    document.body.classList.remove('lt');
    localStorage.setItem('morphoTheme', 'dark');
  }
}, [isLight]);

  // Apply theme and persist on every toggle
  useEffect(() => {
    if (isLight) {
      document.body.classList.add('lt');
      localStorage.setItem('morphoTheme', 'light');
    } else {
      document.body.classList.remove('lt');
      localStorage.setItem('morphoTheme', 'dark');
    }
  }, [isLight]);

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setStatus('submitting');

    const formData = new FormData();
    formData.append('access_key', process.env.NEXT_PUBLIC_WEB3FORMS_KEY || '');
    formData.append('name', name);
    formData.append('email', email);
    formData.append('message', message);
    formData.append('botcheck', '');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        body: formData,
      });

      if (response.ok) {
        setStatus('success');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <main className="pt-25 pb-30 relative z-10 min-h-screen">
      <div className="max-w-200 mx-auto px-7 relative">

        <div className="absolute top-0 left-7">
          <Link
            href="/"
            className="flex items-center gap-1.5 px-3.5 py-1.75 rounded-[100px] text-[12px] font-medium transition-all duration-200 hover:opacity-80 no-underline"
            style={{ backgroundColor: 'var(--sf)', border: '1px solid var(--br2)', color: 'var(--t2)', fontFamily: 'var(--fb)' }}
          >
            <span className="text-[14px] leading-none mb-0.5">←</span>
            <span>Back to Home</span>
          </Link>
        </div>

        <div className="absolute top-0 right-7">
          <button
            onClick={() => setIsLight(!isLight)}
            className="flex items-center gap-1.5 px-3.5 py-1.75 rounded-[100px] text-[12px] font-medium transition-all duration-200 hover:opacity-80"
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

        <div className="mb-15 pt-15">
          <p className="text-[12px] font-medium tracking-[1.5px] uppercase mb-3.5" style={{ color: 'var(--ac)' }}>
            Support
          </p>
          <h1 className="text-[clamp(36px,5vw,56px)] font-black tracking-[-1.5px] leading-[1.05] mb-4" style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}>
            Contact Us
          </h1>
          <p className="text-[16px] font-light" style={{ color: 'var(--t2)' }}>
            Have a question or found a bug? Send us a message and we&apos;ll get back to you.
          </p>
        </div>

        <div className="flex flex-col gap-5 max-w-125">

          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium tracking-[0.5px] uppercase" style={{ color: 'var(--t3)' }}>Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full p-[14px_18px] rounded-xl text-[15px] outline-none transition-all duration-200 hover:opacity-90 focus:opacity-100"
              style={{ backgroundColor: 'var(--sf)', border: '1px solid var(--br2)', color: 'var(--t1)' }}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium tracking-[0.5px] uppercase" style={{ color: 'var(--t3)' }}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full p-[14px_18px] rounded-xl text-[15px] outline-none transition-all duration-200 hover:opacity-90 focus:opacity-100"
              style={{ backgroundColor: 'var(--sf)', border: '1px solid var(--br2)', color: 'var(--t1)' }}
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-[13px] font-medium tracking-[0.5px] uppercase" style={{ color: 'var(--t3)' }}>Message</label>
            <textarea
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              rows={5}
              className="w-full p-[14px_18px] rounded-xl text-[15px] outline-none transition-all duration-200 resize-y hover:opacity-90 focus:opacity-100"
              style={{ backgroundColor: 'var(--sf)', border: '1px solid var(--br2)', color: 'var(--t1)' }}
            />
          </div>

          <button
            onClick={handleSubmit}
            disabled={status === 'submitting' || !name.trim() || !email.trim() || !message.trim()}
            className="mt-2.5 w-full p-4 rounded-xl text-white font-bold text-[15px] transition-all duration-200 hover:-translate-y-0.5 disabled:opacity-70 disabled:hover:translate-y-0"
            style={{ backgroundColor: 'var(--ac)', fontFamily: 'var(--fh)' }}
          >
            {status === 'submitting' ? 'Sending...' : 'Send Message'}
          </button>

          {status === 'success' && (
            <p className="text-[14px] mt-2.5 font-medium" style={{ color: 'var(--ok)' }}>
              ✓ Message sent successfully! We will get back to you soon.
            </p>
          )}
          {status === 'error' && (
            <p className="text-[14px] mt-2.5 font-medium text-red-500">
              Something went wrong. Please try sending your message again.
            </p>
          )}

        </div>

      </div>
    </main>
  );
}