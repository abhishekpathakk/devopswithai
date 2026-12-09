import React, { useEffect } from 'react';

const TermsOfService = () => {
  useEffect(() => {
    document.title = 'Terms of Service | DevOpsWithAI';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        'Terms of Service for DevOpsWithAI (devopswithai.in) covering consulting, architecture blueprints, and industrial training.'
      );
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ paddingTop: '110px', paddingBottom: '6rem' }}>
      <article className="container" style={{ maxWidth: '820px' }}>
        <span className="mono-label">LEGAL // TERMS OF SERVICE</span>
        <h1 className="text-display" style={{ marginBottom: '1.5rem' }}>
          Terms of Service
        </h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2.5rem' }}>
          By accessing or using <strong>devopswithai.in</strong>, operated by Abhishek Pathak
          (&ldquo;DevOpsWithAI&rdquo;), you agree to the following terms.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <section style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>1. Scope of Information</h2>
            <p style={{ fontSize: '1rem', marginBottom: 0 }}>
              All architecture blueprints, Modernization Lab demos, and technical write-ups on this
              website are provided for informational and illustrative purposes. Formal consulting,
              development, or modernization engagements are governed by separate written statements
              of work (SOW) or service agreements.
            </p>
          </section>

          <section style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>2. Industrial Training &amp; Careers</h2>
            <p style={{ fontSize: '1rem', marginBottom: 0 }}>
              Submitting an enrollment inquiry or career application does not guarantee cohort
              admission or an offer of employment. Curriculum schedules, mentorship formats, and
              role availability are subject to review and mutual confirmation.
            </p>
          </section>

          <section style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>3. Intellectual Property</h2>
            <p style={{ fontSize: '1rem', marginBottom: 0 }}>
              All original content, branding, interactive demos, and copy on devopswithai.in remain
              the intellectual property of Abhishek Pathak / DevOpsWithAI unless otherwise stated.
              Third-party cloud and open-source trademarks belong to their respective owners.
            </p>
          </section>

          <section style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>4. Acceptable Use &amp; Liability</h2>
            <p style={{ fontSize: '1rem', marginBottom: 0 }}>
              You agree not to misuse this website, attempt unauthorized access to backend
              endpoints, or run automated scraping/load traffic against our infrastructure. This
              website is provided &ldquo;as is&rdquo; without warranties of any kind, and we are not
              liable for indirect or consequential damages arising from its use.
            </p>
          </section>

          <section style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>5. Contact</h2>
            <p style={{ fontSize: '1rem', marginBottom: 0 }}>
              Questions regarding these terms can be directed to{' '}
              <a
                href="mailto:mr.abhishekpathak@gmail.com"
                style={{ color: 'var(--color-text-primary)', textDecoration: 'underline' }}
              >
                mr.abhishekpathak@gmail.com
              </a>
              .
            </p>
          </section>
        </div>
      </article>
    </div>
  );
};

export default TermsOfService;
