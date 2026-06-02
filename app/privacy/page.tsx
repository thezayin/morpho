import type { Metadata } from 'next';
import { buildMetadata } from '../../core/seo/metadata';
import { Footer } from '../../core/ui/Footer';
import { Header } from '../../core/ui/Header';

export const metadata: Metadata = buildMetadata({
  title: 'Privacy Policy — Morpho',
  description: 'Privacy Policy for Morpho image converter.',
  path: '/privacy',
});

export default function PrivacyPage() {
  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', color: 'var(--t1)' }}>
      <Header />

      <main>
        <div className="page-content">
          <h1>Privacy Policy</h1>
          <p style={{ color: 'var(--t3)', fontSize: '13px', marginBottom: '32px' }}>
            Last updated: January 2025
          </p>

          <h2>Overview</h2>
          <p>
            Morpho is designed to be private by architecture. Your images are
            processed entirely in your browser using your device&apos;s own
            computing power. No image data is ever transmitted to any server.
          </p>

          <h2>Information we collect</h2>
          <p>
            If you accept analytics cookies, we collect anonymous usage data
            including page views, which conversion formats are most popular,
            and general geographic region. This data is collected via Firebase
            Analytics and is never linked to personally identifiable
            information.
          </p>
          <p>
            We do not collect your name, email address, or any information
            about the images you convert.
          </p>

          <h2>Cookies</h2>
          <p>
            We use the following cookies:
          </p>
          <ul>
            <li>
              <strong>Necessary:</strong> A cookie to remember your consent
              choice so we do not show the banner on every visit.
            </li>
            <li>
              <strong>Analytics (optional):</strong> Firebase Analytics cookies
              that help us understand how Morpho is used. These are only set if
              you accept analytics cookies.
            </li>
          </ul>

          <h2>Third party services</h2>
          <p>
            If you accept analytics cookies, your usage data is processed by
            Firebase Analytics (Google LLC). Their privacy policy is available
            at firebase.google.com.
          </p>
          <p>
            Error monitoring is provided by Sentry. Sentry may collect
            technical information about errors including browser version and
            operating system. No image data is included in error reports.
          </p>

          <h2>Data retention</h2>
          <p>
            Analytics data is retained for 14 months and then automatically
            deleted. You can request deletion of any data associated with your
            session by contacting us.
          </p>

          <h2>Your rights</h2>
          <p>
            Under GDPR you have the right to access, correct, and delete your
            data. To exercise these rights please contact us at the address
            below.
          </p>

          <h2>Contact</h2>
          <p>
            For privacy questions please contact us via the feedback button on
            the main page or by email at privacy@morpho.app.
          </p>
        </div>
      </main>

      <Footer />
    </div>
  );
}