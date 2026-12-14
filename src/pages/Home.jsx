import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PROFILE } from '../data/profile';
import { CASE_STUDIES } from '../data/caseStudies';
import { PROGRAMS, PROGRAM_FEE, BATCH_SCHEDULE } from '../data/programs';

const TOPICS = ['Consulting / Architecture', 'Legacy Modernization', 'Careers / Role Application', 'Industrial Training'];

const Home = () => {
  const [contactData, setContactData] = useState({ name: '', email: '', topic: TOPICS[0], message: '' });
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [contactSubmitted, setContactSubmitted] = useState(false);
  const [contactError, setContactError] = useState('');

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setContactSubmitting(true);
    setContactError('');
    const webhookUrl =
      import.meta.env.VITE_TRAINING_WEBHOOK_URL ||
      'https://53ky6bcalhclxal32iwopxvqym0gaqyl.lambda-url.us-east-1.on.aws/';
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...contactData,
          source: 'home-contact-form',
          submittedAt: new Date().toISOString()
        })
      });
      if (res.ok) {
        setContactSubmitted(true);
      } else {
        setContactError('Unable to send right now. Please email mr.abhishekpathak@gmail.com directly.');
      }
    } catch {
      setContactError('Network error. Please email mr.abhishekpathak@gmail.com directly.');
    } finally {
      setContactSubmitting(false);
    }
  };

  return (
    <>
      <section className="hero-portrait home-hero">
        <div className="container">
          <h1 className="hero-portrait-title home-hero-title">
            I help software teams ship to production often, and sleep through the night afterwards.
          </h1>

          <div className="home-hero-row">
            <div>
              <p className="hero-portrait-lead">
                I build the pipelines, infrastructure and release checks that let your team move
                fast without breaking what customers depend on, drawing on {PROFILE.experience} of
                modernizing platforms for {PROFILE.industries} companies.
              </p>
              <div className="hero-portrait-actions">
                <a href="#contact" className="btn btn-primary">Book a call</a>
                <Link to="/modernization-lab" className="hero-text-link">See how I work</Link>
              </div>
            </div>

            <Link to="/about" className="home-byline">
              <img
                src="/assets/abhishek-360.webp"
                width="360"
                height="360"
                alt=""
                fetchPriority="high"
              />
              <span>
                <span className="home-byline-name">{PROFILE.name}</span>
                <span className="home-byline-role">{PROFILE.title}</span>
                <span className="home-byline-more">About me</span>
              </span>
            </Link>
          </div>

          <div className="home-help" id="services">
            <h2 className="home-help-title">What I can help with</h2>
            <ul className="home-help-list">
              <li>
                <Link to="/services/devops-cloud">DevOps and cloud engineering</Link>
                <p>CI/CD, infrastructure as code and Kubernetes set up so releases are routine.</p>
              </li>
              <li>
                <Link to="/services/modernization">Legacy apps and websites</Link>
                <p>Modernize an ageing application or an old, slow website into something you can change without fear.</p>
              </li>
              <li>
                <Link to="/services/cloud-migration">Cloud and workload migration</Link>
                <p>Move workloads across AWS, Azure and GCP without a risky big-bang cutover.</p>
              </li>
              <li>
                <Link to="/services/mlops">MLOps and AI in production</Link>
                <p>Get models trained, deployed and monitored like any other service.</p>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 2. How I work: one plain statement, said once */}
      <section className="home-section home-approach">
        <div className="container home-split">
          <h2 className="home-section-title">
            Most teams can write code quickly now. Getting it safely into production is the hard part.
          </h2>
          <div className="home-prose">
            <p>
              AI tools can produce a working prototype in an afternoon. They can also leave you with
              code nobody understands and a release process held together by one person&apos;s memory.
            </p>
            <p>
              I set up delivery so that machines do the repetitive checking and people make the
              decisions:
            </p>
            <ol className="home-flow">
              <li>
                <strong>Every pull request is checked by an AI agent.</strong> It runs the tests, reads
                the change, flags bugs and security problems, and suggests fixes.
              </li>
              <li>
                <strong>An engineer reviews it.</strong> The findings and suggested fixes are accepted
                or rejected by a person. Nothing merges without that approval.
              </li>
              <li>
                <strong>Then it ships on its own.</strong> The pipeline deploys in stages, watches
                the health checks, and rolls back automatically if something looks wrong.
              </li>
            </ol>
            <p>
              Your team spends less time on manual checks and late-night releases, and keeps full
              control over what reaches customers.
            </p>
            <p>
              <Link to="/modernization-lab" className="home-inline-link">See five worked examples in the Modernization Lab</Link>
            </p>
          </div>
        </div>
      </section>

      {/* 3. Proof: real engagements, told as short stories */}
      <section className="home-section">
        <div className="container">
          <div className="home-section-head">
            <h2 className="home-section-title">Selected work</h2>
            <Link to="/case-studies" className="home-inline-link">All case studies</Link>
          </div>
          <ul className="home-work-list">
            {CASE_STUDIES.map((study) => (
              <li key={study.id}>
                <p className="home-work-industry">{study.industry}</p>
                <h3>
                  <Link to={`/case-studies#${study.id}`}>{study.title}</Link>
                </h3>
                <p>{study.result}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. Training: the second half of the business, kept short */}
      <section className="home-section">
        <div className="container home-split">
          <h2 className="home-section-title">I also train engineers who are starting out.</h2>
          <div className="home-prose">
            <p>
              {PROGRAMS.length} live online programs in DevOps, cloud, data and AI, at one flat fee of{' '}
              {PROGRAM_FEE}. Students build the kind of systems companies like TCS and Accenture run,
              and get help with resumes, mock interviews and referrals. {BATCH_SCHEDULE}
            </p>
            <p className="home-link-row">
              <Link to="/industrial-training#programs-heading" className="home-inline-link">See the programs</Link>
              <Link to="/student-portal" className="home-inline-link">Student portal</Link>
            </p>
          </div>
        </div>
      </section>

      {/* 5. Contact */}
      <section id="contact" className="home-section home-contact">
        <div className="container home-split">
          <div>
            <h2 className="home-section-title">Tell me about your project.</h2>
            <div className="home-prose">
              <p>
                A few lines about where things stand is enough. I reply to every message myself,
                usually within two working days.
              </p>
              <p className="home-link-row">
                <a href={`mailto:${PROFILE.email}?subject=Project%20enquiry`} className="home-inline-link">{PROFILE.email}</a>
                <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="home-inline-link">LinkedIn</a>
              </p>
            </div>
          </div>

          {contactSubmitted ? (
            <div className="home-form home-form-done" role="status">
              <h3>Thanks, your message is on its way.</h3>
              <p>I&apos;ll get back to you soon.</p>
              <button
                type="button"
                className="btn btn-outline"
                onClick={() => {
                  setContactSubmitted(false);
                  setContactData({ name: '', email: '', topic: TOPICS[0], message: '' });
                }}
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleContactSubmit} className="home-form">
              <div className="home-form-row">
                <label>
                  Name
                  <input
                    id="contact-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={contactData.name}
                    onChange={(e) => setContactData({ ...contactData, name: e.target.value })}
                  />
                </label>
                <label>
                  Email
                  <input
                    id="contact-email"
                    type="email"
                    required
                    autoComplete="email"
                    value={contactData.email}
                    onChange={(e) => setContactData({ ...contactData, email: e.target.value })}
                  />
                </label>
              </div>
              <label>
                What is it about?
                <select
                  id="contact-topic"
                  value={contactData.topic}
                  onChange={(e) => setContactData({ ...contactData, topic: e.target.value })}
                >
                  {TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
                </select>
              </label>
              <label>
                Message
                <textarea
                  id="contact-message"
                  required
                  rows={4}
                  value={contactData.message}
                  onChange={(e) => setContactData({ ...contactData, message: e.target.value })}
                />
              </label>
              {contactError && <p className="home-form-error">{contactError}</p>}
              <button type="submit" disabled={contactSubmitting} className="btn btn-primary">
                {contactSubmitting ? 'Sending…' : 'Send message'}
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
};

export default Home;
