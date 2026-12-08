import React from 'react';
import { ArrowLeft, FileText, ShieldCheck } from 'lucide-react';

interface LegalPageProps {
  onBackHome: () => void;
  onNavigate: (path: '/disclaimer' | '/privacy-policy') => void;
}

export const DisclaimerPage: React.FC<LegalPageProps> = ({ onBackHome, onNavigate }) => {
  return (
    <main
      style={{
        paddingTop: '120px',
        paddingBottom: '5rem',
        backgroundColor: 'var(--bg-obsidian)',
        minHeight: '85vh',
        borderBottom: '1px solid var(--accent-bronze-border)',
      }}
    >
      <div className="container" style={{ maxWidth: '900px' }}>
        <button
          onClick={onBackHome}
          className="btn-outline-bronze"
          style={{ padding: '0.55rem 1.1rem', fontSize: '0.72rem', marginBottom: '2rem' }}
        >
          <ArrowLeft size={14} />
          Back to Portfolio
        </button>

        <div
          className="font-mono"
          style={{
            fontSize: '0.72rem',
            letterSpacing: '0.2em',
            color: 'var(--accent-bronze)',
            textTransform: 'uppercase',
            marginBottom: '0.65rem',
          }}
        >
          <FileText size={13} style={{ display: 'inline', marginRight: '6px' }} />
          Legal &amp; MahaRERA Notice · Effective December 2026
        </div>

        <h1
          className="font-serif"
          style={{
            fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)',
            fontWeight: 500,
            lineHeight: 1.08,
            marginBottom: '2rem',
          }}
        >
          Disclaimer
        </h1>

        <div
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--accent-bronze-border)',
            padding: 'clamp(1.5rem, 4vw, 2.75rem)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.75rem',
            color: 'var(--text-stone)',
            fontSize: '0.95rem',
            lineHeight: 1.78,
          }}
        >
          <section>
            <h2 className="font-serif" style={{ fontSize: '1.5rem', color: 'var(--text-alabaster)', marginBottom: '0.5rem' }}>
              1. Informational Purpose &amp; Identity Disclosure
            </h2>
            <p>
              This website (<strong>anpcorphomes.in</strong>) is an independent informational and
              marketing portal curated to showcase ongoing residential and commercial real estate
              developments by ANP Corp across Pune West (Baner, Balewadi, Wakad, Tathawade, and
              Pimple Nilakh). It is not the official corporate website of the developer (
              <a href="https://www.anpcorp.in" target="_blank" rel="noreferrer" style={{ color: 'var(--accent-bronze)' }}>
                anpcorp.in
              </a>
              ). All content, project summaries, and inquiry forms are intended solely for general
              information and buyer assistance.
            </p>
          </section>

          <section>
            <h2 className="font-serif" style={{ fontSize: '1.5rem', color: 'var(--text-alabaster)', marginBottom: '0.5rem' }}>
              2. MahaRERA Registration &amp; Official Verification
            </h2>
            <p>
              Prospective buyers are advised to verify all project details, sanctioned plans,
              carpet areas, possession timelines, and MahaRERA registration certificates directly
              on the official Maharashtra Real Estate Regulatory Authority portal (
              <a
                href="https://maharera.mahaonline.gov.in/"
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--accent-bronze)' }}
              >
                maharera.mahaonline.gov.in
              </a>
              ). Indicative registrations referenced on this site include ANP Privado (
              <code>PR1260002500840</code>), ANP Universe (<code>P52100030318</code>), ANP
              Autograph (<code>P52100051641</code>), ANP Memento (<code>P52100026219</code>), ANP
              Ultimus (<code>P52100047835</code>), ANP Atlantis (<code>P52100024229</code>), ANP
              Retreat (<code>P52100034557</code>), and ANP Bizsquare (<code>P52100055995</code>).
              Pre-launch / Expression of Interest (EOI) developments such as{' '}
              <strong>ANP New Launch — Wakad</strong> are subject to statutory approvals and formal
              MahaRERA registration prior to allotment.
            </p>
          </section>

          <section>
            <h2 className="font-serif" style={{ fontSize: '1.5rem', color: 'var(--text-alabaster)', marginBottom: '0.5rem' }}>
              3. Artistic Renders, Floor Plans &amp; Indicative Pricing
            </h2>
            <p>
              All architectural visuals, master layout diagrams, CAD floor plans, room dimensions,
              amenities, and specifications displayed on this website are artistic impressions or
              indicative layouts for reference only and do not constitute a legal offer, contract,
              or warranty. Indicative prices, EMI estimates, and stamp duty calculations are
              approximate and exclude statutory taxes, GST, legal charges, and floor-rise premiums,
              which are governed strictly by the official developer cost sheet and Agreement for
              Sale.
            </p>
          </section>

          <section>
            <h2 className="font-serif" style={{ fontSize: '1.5rem', color: 'var(--text-alabaster)', marginBottom: '0.5rem' }}>
              4. No Financial or Legal Advice &amp; Limitation of Liability
            </h2>
            <p>
              Nothing on this website constitutes legal, tax, mortgage, or investment advice. By
              accessing this website or submitting an inquiry, you acknowledge that neither the
              website operators nor its advisors shall be liable for any direct or indirect loss
              arising from reliance on indicative information herein. Please review our{' '}
              <button
                onClick={() => onNavigate('/privacy-policy')}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: 'var(--accent-bronze)',
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  fontSize: 'inherit',
                }}
              >
                Privacy Policy
              </button>{' '}
              for details on how your inquiry data is handled.
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};

export const PrivacyPolicyPage: React.FC<LegalPageProps> = ({ onBackHome, onNavigate }) => {
  return (
    <main
      style={{
        paddingTop: '120px',
        paddingBottom: '5rem',
        backgroundColor: 'var(--bg-obsidian)',
        minHeight: '85vh',
        borderBottom: '1px solid var(--accent-bronze-border)',
      }}
    >
      <div className="container" style={{ maxWidth: '900px' }}>
        <button
          onClick={onBackHome}
          className="btn-outline-bronze"
          style={{ padding: '0.55rem 1.1rem', fontSize: '0.72rem', marginBottom: '2rem' }}
        >
          <ArrowLeft size={14} />
          Back to Portfolio
        </button>

        <div
          className="font-mono"
          style={{
            fontSize: '0.72rem',
            letterSpacing: '0.2em',
            color: 'var(--accent-bronze)',
            textTransform: 'uppercase',
            marginBottom: '0.65rem',
          }}
        >
          <ShieldCheck size={13} style={{ display: 'inline', marginRight: '6px' }} />
          Privacy &amp; Data Protection · Effective December 2026
        </div>

        <h1
          className="font-serif"
          style={{
            fontSize: 'clamp(2.4rem, 4.5vw, 3.6rem)',
            fontWeight: 500,
            lineHeight: 1.08,
            marginBottom: '2rem',
          }}
        >
          Privacy Policy
        </h1>

        <div
          style={{
            backgroundColor: 'var(--bg-card)',
            border: '1px solid var(--accent-bronze-border)',
            padding: 'clamp(1.5rem, 4vw, 2.75rem)',
            display: 'flex',
            flexDirection: 'column',
            gap: '1.75rem',
            color: 'var(--text-stone)',
            fontSize: '0.95rem',
            lineHeight: 1.78,
          }}
        >
          <section>
            <h2 className="font-serif" style={{ fontSize: '1.5rem', color: 'var(--text-alabaster)', marginBottom: '0.5rem' }}>
              1. Information We Collect
            </h2>
            <p>
              When you voluntarily submit a Private Viewing, Brochure, or Concierge inquiry on{' '}
              <strong>anpcorphomes.in</strong>, we collect only the contact details you provide —
              including your full name, mobile number, email address, and preferred project or unit
              configuration. We also collect standard non-personally-identifiable technical logs
              (browser type, device viewport, and page interactions) to maintain site security and
              performance.
            </p>
          </section>

          <section>
            <h2 className="font-serif" style={{ fontSize: '1.5rem', color: 'var(--text-alabaster)', marginBottom: '0.5rem' }}>
              2. How We Use Your Information
            </h2>
            <p>
              Your information is used strictly to: (a) share requested project brochures, floor
              plans, and indicative cost sheets; (b) coordinate scheduled site visits and private
              walkthroughs; and (c) respond to your queries via phone, email, or WhatsApp. By
              submitting an inquiry, you authorize our relationship advisors to contact you
              regarding the selected property, even if your number is registered on DND/NCPR.
            </p>
          </section>

          <section>
            <h2 className="font-serif" style={{ fontSize: '1.5rem', color: 'var(--text-alabaster)', marginBottom: '0.5rem' }}>
              3. Cookies, Google Services &amp; Advertising Disclosures
            </h2>
            <p>
              We may use first-party cookies, Cloudflare edge security telemetry, and Google
              Analytics or Google Ads conversion/remarketing tags to measure campaign performance
              and improve user experience. Third-party vendors, including Google, may use cookies
              to serve relevant ads based on prior visits to this website. You may opt out of
              personalized advertising at any time via{' '}
              <a
                href="https://adssettings.google.com"
                target="_blank"
                rel="noreferrer"
                style={{ color: 'var(--accent-bronze)' }}
              >
                Google Ads Settings
              </a>{' '}
              or manage cookie preferences directly in your browser.
            </p>
          </section>

          <section>
            <h2 className="font-serif" style={{ fontSize: '1.5rem', color: 'var(--text-alabaster)', marginBottom: '0.5rem' }}>
              4. Data Sharing, Security &amp; Retention
            </h2>
            <p>
              We do not sell, rent, or trade your personal information to unrelated third-party
              marketers. Your inquiry details are shared solely with authorized project sales
              advisors or developer representatives strictly for fulfilling your property request.
              All traffic is encrypted via HTTPS/TLS with strict Content Security Policy and
              security headers.
            </p>
          </section>

          <section>
            <h2 className="font-serif" style={{ fontSize: '1.5rem', color: 'var(--text-alabaster)', marginBottom: '0.5rem' }}>
              5. Your Rights &amp; Grievance Contact
            </h2>
            <p>
              You have the right to request access to, correction of, or deletion of your personal
              data, or to opt out of future communications at any time. To exercise these rights,
              email{' '}
              <a href="mailto:concierge@anpcorp.in" style={{ color: 'var(--accent-bronze)' }}>
                concierge@anpcorp.in
              </a>{' '}
              or call <span className="font-mono">+91 20 6708 9900</span>. Please also review our{' '}
              <button
                onClick={() => onNavigate('/disclaimer')}
                style={{
                  background: 'none',
                  border: 'none',
                  padding: 0,
                  color: 'var(--accent-bronze)',
                  textDecoration: 'underline',
                  cursor: 'pointer',
                  fontSize: 'inherit',
                }}
              >
                Disclaimer
              </button>
              .
            </p>
          </section>
        </div>
      </div>
    </main>
  );
};
