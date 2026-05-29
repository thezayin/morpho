'use client';

export function FaqAccordion() {
  const faqs = [
    { q: 'Is Morpho actually free — no hidden costs?', a: 'Yes, completely free. Because all processing runs inside your browser, we have no server costs to pass on. There are no premium tiers, no watermarks, and no account required. It will always be free.' },
    { q: 'How is my privacy guaranteed?', a: 'Your images are processed entirely using the Web APIs built into your browser — specifically the Canvas API. No data is ever sent to any server. We do not even have a server capable of receiving images. It is private at the architectural level, not just by policy.' },
    { q: 'How do I convert an iPhone HEIC photo to JPG?', a: 'Select your HEIC file using the upload area above. The format is auto-detected. Set the output to JPG using the dropdown, then click Convert. Modern browsers support HEIC natively, so this is fully handled in-browser without any plugins.' },
    { q: 'Does converting WebP to PNG reduce quality?', a: 'No. When converting from any format to PNG (a lossless format), pixel data is mapped 1:1 with no recompression. Your image will be identical to the original in terms of visual quality and dimensions.' },
    { q: 'Why should I use WebP instead of JPG or PNG?', a: 'WebP is a modern format developed by Google that offers significantly smaller file sizes than JPG or PNG at equivalent visual quality — typically 25–34% smaller. It also supports transparency (like PNG) and animation (like GIF). All major browsers and platforms now support WebP natively.' },
    { q: 'Is there a file size or batch limit?', a: 'Files up to 50MB are supported. This limit exists to prevent your browser tab from running out of memory on mobile devices. For most photos and graphics this is well above what you will ever need. Batch conversion is not currently supported — files are processed one at a time.' }
  ];

  return (
    <section id="faq" className="pt-[60px] pb-[100px] relative z-10">
      <div className="max-w-[1100px] mx-auto px-[28px]">
        
        <div className="text-center pb-[48px]">
          <p 
            className="inline-block text-[11px] font-medium tracking-[1.5px] uppercase mb-[14px]" 
            style={{ color: 'var(--ac)' }}
          >
            FAQ
          </p>
          <h2 
            className="text-[clamp(32px,5vw,52px)] font-black tracking-[-1.5px] leading-[1.05]" 
            style={{ fontFamily: 'var(--fh)', color: 'var(--t1)' }}
          >
            Questions answered.
          </h2>
        </div>
        
        <div className="max-w-[700px] mx-auto flex flex-col gap-[8px]">
          {faqs.map((faq, i) => (
            <details 
              key={i} 
              className="group overflow-hidden rounded-[16px] transition-colors duration-200"
              style={{ backgroundColor: 'var(--sf)', border: '1px solid var(--br)' }}
            >
              <summary 
                className="flex justify-between items-center gap-[16px] p-[20px_24px] text-[15px] font-medium cursor-pointer list-none transition-colors duration-200 [&::-webkit-details-marker]:hidden"
                style={{ color: 'var(--t1)' }}
              >
                {faq.q}
                <span 
                  className="w-[24px] h-[24px] rounded-[7px] flex items-center justify-center shrink-0 text-[14px] transition-all duration-300 group-open:rotate-45 group-open:bg-[var(--acg)]"
                  style={{ backgroundColor: 'var(--sf2)', border: '1px solid var(--br2)', color: 'var(--ac)' }}
                >
                  +
                </span>
              </summary>
              <p 
                className="p-[0_24px_20px] text-[14.5px] font-light leading-[1.7]"
                style={{ color: 'var(--t2)' }}
              >
                {faq.a}
              </p>
            </details>
          ))}
        </div>

      </div>
    </section>
  );
}