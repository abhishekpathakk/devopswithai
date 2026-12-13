import { useEffect } from 'react';
import { PROFILE } from '../data/profile';

const About = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="about-page">
      <section className="hero-portrait about-intro">
        <div className="container hero-portrait-grid">
          <div className="hero-portrait-copy">
            <h1 className="hero-portrait-title">Abhishek Pathak</h1>
            <p className="about-role">{PROFILE.title}</p>

            <div className="about-story">
              <p>
                I&apos;ve spent {PROFILE.experience} building and modernizing platforms for{' '}
                {PROFILE.industries} companies: moving legacy systems to the cloud, writing
                infrastructure as code, running Kubernetes in production, and setting up the
                pipelines and security checks that let teams release with confidence.
              </p>
              <p>
                I started DevOpsWithAI to do that work directly for teams that need it, and to
                train engineers who are starting out through hands-on industrial training.
              </p>
              <p>
                I use AI to move faster, but every change still goes through review, tests and a
                staged release before it reaches production.
              </p>
            </div>

            <dl className="hero-portrait-facts about-facts">
              <div>
                <dt>Cloud</dt>
                <dd>AWS, GCP and Azure, including AWS CDK, BigQuery and Cloud Spanner</dd>
              </div>
              <div>
                <dt>Platform &amp; delivery</dt>
                <dd>Kubernetes, Terraform, GitLab CI, ArgoCD and platform engineering</dd>
              </div>
              <div>
                <dt>Security &amp; AI</dt>
                <dd>DevSecOps, MLOps and AI-driven engineering with human review</dd>
              </div>
            </dl>

            <div className="hero-portrait-actions about-actions">
              <a href={`mailto:${PROFILE.email}`} className="btn btn-primary">Email me</a>
              <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="hero-text-link">
                LinkedIn profile
              </a>
            </div>
          </div>

          <figure className="hero-portrait-figure">
            <img
              src="/assets/abhishek-636.webp"
              srcSet="/assets/abhishek-360.webp 360w, /assets/abhishek-636.webp 800w"
              sizes="(max-width: 1024px) 112px, 420px"
              width="800"
              height="800"
              alt="Portrait of Abhishek Pathak"
              fetchPriority="high"
            />
          </figure>
        </div>
      </section>
    </div>
  );
};

export default About;
