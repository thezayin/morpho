'use client';

export function Footer() {
  // Removed the extra comma after the About Us link!
  const links = [
    { name: 'Privacy Policy', href: '/privacy' },
    { name: 'Terms of Service', href: '/terms' },
    { name: 'About Us', href: '/about' },
    { name: 'Contact Us', href: '/contact' }
  ];

  return (
    <footer 
      className="py-[48px] px-[28px] relative z-10"
      style={{ borderTop: '1px solid var(--br)' }}
    >
      <div className="max-w-[1100px] mx-auto flex justify-between items-center flex-wrap gap-[24px]">
        
        {/* LOGO - Now links back to the home page ("/") */}
        <a 
          href="/" 
          className="flex items-center gap-[5px] text-[18px] font-black no-underline"
          style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}
        >
          Morpho 
          <span 
            className="w-[6px] h-[6px] rounded-full" 
            style={{ backgroundColor: 'var(--ac)' }} 
          />
        </a>

        {/* LINKS */}
        <ul className="flex gap-[20px] list-none flex-wrap m-0 p-0">
          {links.map((link) => (
            <li key={link.name}>
              {/* Uses the specific href from the array above */}
              <a 
                href={link.href} 
                className="text-[13px] no-underline transition-opacity duration-200 hover:opacity-70"
                style={{ color: 'var(--t3)' }}
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        {/* COPYRIGHT */}
        <p 
          className="w-full text-center text-[12px] mt-[20px]"
          style={{ color: 'var(--t3)' }}
        >
          © 2026 Morpho. All rights reserved. Built for speed and privacy. Zero server-side processing.
        </p>

      </div>
    </footer>
  );
}