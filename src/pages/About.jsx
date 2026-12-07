import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { Mail, ExternalLink, Award, ShieldCheck, Zap } from 'lucide-react';
import MascotHero from '../components/MascotHero';

const About = () => {
  useEffect(() => {
    // Dynamic Title for SEO
    document.title = "Abhishek Pathak | Founder of DevOpsWithAI";
    
    // Update Meta Description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", "Meet Abhishek Pathak, the visionary behind DevOpsWithAI. Expert in GCP, Kubernetes, and AI-driven infrastructure optimization.");
    }
  }, []);

  // Structured Data (JSON-LD) for Google
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Abhishek Pathak",
    "jobTitle": "DevOps & AI Architect",
    "url": "https://devopswithai.in/about",
    "sameAs": [
      "https://www.linkedin.com/in/abhishekpathakk9/"
    ],
    "worksFor": {
      "@type": "Organization",
      "name": "DevOpsWithAI"
    }
  };

  return (
    <div className="about-page">
      {/* Structured Data for SEO */}
      <script type="application/ld+json">
        {JSON.stringify(structuredData)}
      </script>

      {/* Interactive Animated Mascot Hero */}
      <MascotHero />

      <section id="about-bio" className="section">
        <div className="container">
          <div className="about-content" style={{ maxWidth: '860px', margin: '0 auto', textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}
            >
              <span className="hero-badge" style={{ marginBottom: 0 }}>
                The Mind Behind DevOpsWithAI
              </span>
              <span className="hero-badge" style={{ marginBottom: 0, borderColor: 'rgba(0, 210, 255, 0.4)', color: 'var(--color-accent)' }}>
                8+ Years Experience • Principal Architect
              </span>
            </motion.div>
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-display"
              style={{ marginBottom: '1.5rem' }}
            >
              Abhishek Pathak
            </motion.h1>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              style={{ fontSize: 'min(1.2rem, 4.5vw)', color: 'var(--color-text-secondary)', marginBottom: '2rem' }}
            >
              DevOps Architect, Cloud Infrastructure Specialist, and AI Integration Expert. 
              Trusted by engineering leaders to modernize legacy enterprise platforms for global giants including <strong>Costco</strong>, <strong>FedEx</strong>, and <strong>Hyundai</strong>, utilizing modern IaC like AWS CDK, multi-cloud architectures, and production MLOps.
            </motion.p>

            <div className="expertise-tags" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'center', gap: '0.75rem', marginBottom: '2rem' }}>
              {['Enterprise Modernization', 'AWS CDK', 'AWS & Cloud Architecture', 'Kubernetes (GKE/EKS)', 'Google Cloud Platform', 'Cloud Spanner', 'BigQuery', 'MLOps', 'Industrial Training'].map((skill, i) => (
                <span key={i} style={{ 
                  padding: '0.4rem 1rem', 
                  background: 'rgba(255,255,255,0.05)', 
                  border: '1px solid var(--color-border)',
                  borderRadius: '100px',
                  fontSize: '0.85rem'
                }}>
                  {skill}
                </span>
              ))}
            </div>

            <div className="social-links" style={{ display: 'flex', justifyContent: 'center', gap: '1.5rem' }}>
              <a href="https://www.linkedin.com/in/abhishekpathakk9/" target="_blank" rel="noopener noreferrer" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ExternalLink size={20} /> LinkedIn
              </a>
              <a href="mailto:contact@devopswithai.in" className="nav-link" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={20} /> Email
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About DevOpsWithAI Section */}
      <section id="about-impact" className="section" style={{ background: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <div className="section-title">
            <h2>About DevOpsWithAI</h2>
            <p>More than just a consultancy—it's a paradigm shift in engineering.</p>
          </div>
          
          <div className="services-grid">
            <div className="service-card">
              <Zap className="service-icon" />
              <h3>The Vision</h3>
              <p>We believe that DevOps is the backbone of AI. Our mission is to automate the complex, so you can innovate the extraordinary.</p>
            </div>
            <div className="service-card">
              <ShieldCheck className="service-icon" />
              <h3>The Standard</h3>
              <p>Enterprise-grade security, global scalability, and 99.99% reliability aren't goals—they are our starting point.</p>
            </div>
            <div className="service-card">
              <Award className="service-icon" />
              <h3>The Impact</h3>
              <p>From modernizing mission-critical legacy platforms for Costco, FedEx, and Hyundai to architecting automated AWS CDK pipelines and multi-region clusters, we deliver results that scale globally.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
