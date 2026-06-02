'use client';

export function FeaturesSection() {
  return (
    <section id="features" className="features-section">
      <div className="wrap">
        
        {/* EXACTLY MAPPED HEADER SECTION */}
        <div className="sec-head">
          <p className="sec-eyebrow">Why Morpho</p>
          <h2 className="sec-title">Built different, by design.</h2>
          <p className="sec-sub">Every choice we made puts you — and your privacy — first.</p>
        </div>

        {/* FEATURE CARDS GRID */}
        <div className="features-grid">
          {/* Note: I added 'vis' to the classes so they appear immediately without needing the scroll-animation script */}
          <div className="feat-card vis">
            <div className="feat-ico">⚡</div>
            <h3 className="feat-title">Lightning-fast processing</h3>
            <p className="feat-desc">No server queues. Your browser&apos;s own engine converts images in milliseconds. Batch process dozens of files without waiting.</p>
          </div>
          
          <div className="feat-card vis">
            <div className="feat-ico">🔒</div>
            <h3 className="feat-title">100% private by architecture</h3>
            <p className="feat-desc">Files never leave your device. There is no server, no upload, no account. It is physically impossible for us to see your images.</p>
          </div>
          
          <div className="feat-card vis">
            <div className="feat-ico">✨</div>
            <h3 className="feat-title">Pixel-perfect output</h3>
            <p className="feat-desc">Our algorithms map pixel data directly with no intermediate compression steps, guaranteeing the sharpest possible result every time.</p>
          </div>
          
          <div className="feat-card vis">
            <div className="feat-ico">♾️</div>
            <h3 className="feat-title">No limits, no account</h3>
            <p className="feat-desc">Convert unlimited files, any size, any time. No credit card, no email, no rate limits. Open the page and it just works.</p>
          </div>
          
          <div className="feat-card vis">
            <div className="feat-ico">📱</div>
            <h3 className="feat-title">HEIC for every device</h3>
            <p className="feat-desc">iPhone photos automatically saved as HEIC? Convert them to JPG or PNG in one click — fully compatible with Windows, Android, and the web.</p>
          </div>
          
          <div className="feat-card vis">
            <div className="feat-ico">🌐</div>
            <h3 className="feat-title">Works offline</h3>
            <p className="feat-desc">Load the page once and Morpho works without an internet connection. Perfect for sensitive documents or low-connectivity environments.</p>
          </div>
        </div>

      </div>
    </section>
  );
}