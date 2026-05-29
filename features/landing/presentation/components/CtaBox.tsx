'use client';

export function CtaBox() {
  const handleScrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <section className="pt-[60px] pb-[120px] relative z-10">
      <div className="max-w-[1100px] mx-auto px-[28px]">
        
        {/* THE CTA BOX */}
        <div 
          className="relative overflow-hidden text-center mx-auto max-w-[800px] rounded-[32px] p-[72px_48px]"
          style={{ 
            backgroundColor: 'var(--sf)', 
            border: '1px solid var(--br2)' 
          }}
        >
          {/* The Top Orange Radial Glow */}
          <div 
            className="absolute top-[-30%] left-1/2 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
            style={{ background: 'radial-gradient(ellipse, var(--acg) 0%, transparent 70%)' }}
          />

          <h2 
            className="text-[clamp(34px,5vw,52px)] font-black tracking-[-1.5px] leading-[1.05] mb-[16px] relative"
            style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}
          >
            Ready to convert?<br/>It takes five seconds.
          </h2>
          
          <p 
            className="text-[16px] font-light mb-[36px] relative"
            style={{ color: 'var(--t2)' }}
          >
            No signup. No waiting. No nonsense.
          </p>

          <button 
            onClick={handleScrollToTop}
            className="group relative inline-flex items-center gap-[10px] px-[36px] py-[16px] rounded-[10px] text-white text-[15px] font-bold overflow-hidden transition-all duration-200 hover:-translate-y-[3px] hover:shadow-2xl"
            style={{ 
              backgroundColor: 'var(--ac)', 
              fontFamily: 'var(--fh)'
            }}
          >
            {/* Glossy shine overlay on the button */}
            <div 
              className="absolute inset-0 pointer-events-none" 
              style={{ background: 'linear-gradient(135deg, rgba(255,255,255,0.15) 0%, transparent 55%)' }} 
            />

            <svg 
              width="16" 
              height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2.2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              className="relative z-10"
            >
              <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
              <polyline points="17 8 12 3 7 8"/>
              <line x1="12" y1="3" x2="12" y2="15"/>
            </svg>
            <span className="relative z-10">Start Converting Free</span>
          </button>
        </div>

      </div>
    </section>
  );
}