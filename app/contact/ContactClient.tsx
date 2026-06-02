'use client';

import { Footer } from '../../core/ui/Footer';
import { Header } from '../../core/ui/Header';
import { ContactProvider } from '../../features/contact/presentation/ContactContext';
import { ContactScreen } from '../../features/contact/presentation/components/ContactScreen';

export function ContactClient() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--t1)' }}>
      <Header />

      <main>
        <div className="page-content">
          <h1>Contact</h1>
          <p>
            Have feedback, a bug report, or a feature request? Fill out the
            form below and we will get back to you.
          </p>

          <ContactProvider>
            <ContactScreen />
          </ContactProvider>
        </div>
      </main>

      <Footer />
    </div>
  );
}