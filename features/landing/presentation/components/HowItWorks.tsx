'use client';

export function HowItWorks() {
  const steps = [
    { num: '01', title: 'Drop your image', desc: 'Drag and drop any image file onto the converter — or click to browse. PNG, JPG, WebP, GIF, AVIF, BMP, and more are all supported.' },
    { num: '02', title: 'Pick your format', desc: 'Select the output format from the dropdown. The source format is detected automatically. Hit the swap button to flip them instantly.' },
    { num: '03', title: 'Download & done', desc: 'Click Convert. Watch the progress ring fill up. Then hit Download. The whole process takes under a second for most images.' }
  ];

  return (
    <section id="how" className="pt-[60px] pb-[100px] relative z-10">
      <div className="max-w-[1100px] mx-auto px-[28px] relative z-10">
        
        {/* The Header (This was already working in your screenshot) */}
        <div className="text-center pb-[48px]">
          <p className="inline-block text-[11px] font-medium tracking-[1.5px] uppercase text-[var(--ac)] mb-[14px]">
            How it works
          </p>
          <h2 
            className="text-[clamp(32px,5vw,52px)] font-black tracking-[-1.5px] leading-[1.05] mb-[14px] text-[var(--t1)]"
            style={{ fontFamily: 'var(--fh)' }}
          >
            Three steps.<br/>That's literally it.
          </h2>
        </div>
        
        {/* THE FIX: Hardcoded the exact grid layout so it doesn't rely on globals.css */}
        <div className="grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-0 border border-[var(--br)] rounded-[24px] overflow-hidden bg-[var(--br)]">
          {steps.map((step, i) => (
            <div 
              key={i} 
              className="p-[40px_32px] relative transition-colors duration-300"
              style={{ backgroundColor: 'var(--bg)' }}
            >
              <p 
                className="text-[52px] font-black tracking-[-2px] mb-[16px] leading-none"
                style={{ fontFamily: 'var(--fh)', color: 'var(--br2)' }}
              >
                {step.num}
              </p>
              <h3 
                className="text-[17px] font-bold mb-[8px] tracking-[-0.2px] text-[var(--t1)]"
                style={{ fontFamily: 'var(--fh)' }}
              >
                {step.title}
              </h3>
              <p className="text-[14px] text-[var(--t2)] leading-[1.65] font-light">
                {step.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}