import React, { useEffect } from 'react';

const PrivacyPolicy = () => {
  useEffect(() => {
    document.title = 'Privacy Policy | DevOpsWithAI';
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute(
        'content',
        'Privacy Policy for DevOpsWithAI (devopswithai.in) — how contact, consultation, and training enrollment information is handled.'
      );
    }
    window.scrollTo(0, 0);
  }, []);

  return (
    <div style={{ paddingTop: '110px', paddingBottom: '6rem' }}>
      <article className="container" style={{ maxWidth: '820px' }}>
        <span className="mono-label">LEGAL // PRIVACY POLICY</span>
        <h1 className="text-display" style={{ marginBottom: '1.5rem' }}>
          Privacy Policy
        </h1>
        <p style={{ color: 'var(--color-text-secondary)', marginBottom: '2.5rem' }}>
          This Privacy Policy explains how DevOpsWithAI (&ldquo;we&rdquo;, &ldquo;us&rdquo;,
          operated by Abhishek Pathak at <strong>devopswithai.in</strong>) collects, uses, and
          protects information you submit when visiting our website or contacting us.
        </p>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <section style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>1. Information We Collect</h2>
            <p style={{ fontSize: '1rem', marginBottom: '0.75rem' }}>
              We only collect information you voluntarily provide through our contact, consultation,
              career application, or industrial training enrollment forms, such as:
            </p>
            <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', color: 'var(--color-text-secondary)', paddingLeft: '1.25rem', listStyle: 'disc' }}>
              <li>Name, email address, and phone number (when provided)</li>
              <li>Project details, company name, or technical inquiry notes</li>
              <li>Training track preferences or job application details (resume/LinkedIn/GitHub links)</li>
            </ul>
          </section>

          <section style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>2. How We Use Information</h2>
            <p style={{ fontSize: '1rem', marginBottom: 0 }}>
              Submitted information is used solely to respond to your inquiry, schedule technical
              consultations, process training enrollments, or evaluate career applications. We do
              not sell, rent, or trade your personal information to third parties.
            </p>
          </section>

          <section style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>3. Infrastructure &amp; Storage</h2>
            <p style={{ fontSize: '1rem', marginBottom: 0 }}>
              Static site assets are served via AWS CloudFront and S3. Form submissions are
              transmitted over HTTPS and stored securely in AWS cloud services (API Gateway, AWS
              Lambda, and DynamoDB) with restricted access controls.
            </p>
          </section>

          <section style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>4. Cookies &amp; Third-Party Links</h2>
            <p style={{ fontSize: '1rem', marginBottom: 0 }}>
              We do not run invasive advertising trackers. Our site may link to external platforms
              such as LinkedIn or GitHub; their respective privacy policies govern your activity on
              those sites.
            </p>
          </section>

          <section style={{ borderTop: '1px solid var(--color-border)', paddingTop: '1.5rem' }}>
            <h2 style={{ fontSize: '1.5rem', marginBottom: '0.75rem' }}>5. Data Requests &amp; Contact</h2>
            <p style={{ fontSize: '1rem', marginBottom: 0 }}>
              You may request access to, correction of, or deletion of your submitted information at
              any time by emailing{' '}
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

export default PrivacyPolicy;
