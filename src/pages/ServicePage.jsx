import { useEffect } from 'react';
import { m } from 'framer-motion';
import { ArrowLeft, ArrowUpRight, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { servicesData } from '../data/servicesData';
import NeuralBackground from '../components/NeuralBackground';
import NotFound from './NotFound';

const ServicePage = () => {
  const { serviceId } = useParams();
  const service = servicesData[serviceId];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [serviceId]);

  if (!service) {
    return <NotFound />;
  }

  const siblingServices = Object.entries(servicesData).filter(([id]) => id !== serviceId);

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } }
  };

  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  return (
    <div style={{ paddingTop: '80px' }}>
      {/* Service Hero */}
      <section className="section" style={{ position: 'relative', overflow: 'hidden', padding: '6rem 0', backgroundColor: 'var(--color-bg-secondary)' }}>
        <NeuralBackground />
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <m.div initial={false} animate="visible" variants={staggerContainer} style={{ maxWidth: '820px' }}>
            <nav aria-label="Breadcrumb" style={{ marginBottom: '1.25rem', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', color: 'var(--color-text-secondary)' }}>
              <ol style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem', listStyle: 'none', padding: 0, margin: 0 }}>
                <li>
                  <Link to="/" style={{ color: 'var(--color-text-secondary)', textDecoration: 'underline' }}>Home</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li>
                  <Link to="/#expertise" style={{ color: 'var(--color-text-secondary)', textDecoration: 'underline' }}>Services</Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" style={{ color: 'var(--color-text-primary)' }}>{service.title}</li>
              </ol>
            </nav>

            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.75rem', color: 'var(--color-text-secondary)', fontWeight: 500 }}>
              <ArrowLeft size={18} /> Back to Home
            </Link>
            <m.h1 variants={fadeInUp} className="text-display" style={{ marginBottom: '1.5rem' }}>{service.title}</m.h1>
            <m.p variants={fadeInUp} style={{ fontSize: '1.25rem' }}>{service.description}</m.p>
          </m.div>
        </div>
      </section>

      {/* Capabilities / Features */}
      <section className="section">
        <div className="container">
          <div style={{ marginBottom: '2rem' }}>
            <span className="mono-label">ENGINEERING CAPABILITIES</span>
            <h2 className="text-title" style={{ marginBottom: 0 }}>Core Architecture &amp; Delivery Scope</h2>
          </div>
          <m.div initial={false} whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="services-grid">
            {service.features.map((feature, idx) => (
              <m.div key={idx} variants={fadeInUp} className="service-card" style={{ padding: '2.5rem 2rem' }}>
                <CheckCircle2 size={32} color="var(--color-accent)" style={{ marginBottom: '1.25rem' }} />
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.85rem' }}>{feature.title}</h3>
                <p style={{ fontSize: '1rem', marginBottom: 0 }}>{feature.desc}</p>
              </m.div>
            ))}
          </m.div>
        </div>
      </section>

      {/* Deliverables & Quality Standard */}
      {service.deliverables && (
        <section className="section" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
          <div className="container">
            <m.div
              initial={false}
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeInUp}
              style={{ maxWidth: '820px', margin: '0 auto' }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
                <ShieldCheck size={28} color="var(--color-accent)" />
                <h2 style={{ marginBottom: 0 }}>What You Receive</h2>
              </div>
              <p style={{ marginBottom: '2rem' }}>
                Every engagement follows my production-grade engineering standard—combining AI-accelerated delivery with human architectural review, automated testing, security scanning, and deployment readiness.
              </p>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '1rem' }}>
                {service.deliverables.map((item, i) => (
                  <div
                    key={i}
                    style={{
                      padding: '1.25rem 1.5rem',
                      borderRadius: '12px',
                      background: 'rgba(10, 17, 32, 0.7)',
                      border: '1px solid rgba(56, 189, 248, 0.2)',
                      display: 'flex',
                      alignItems: 'center',
                      gap: '0.75rem',
                      color: 'var(--color-text-primary)',
                      fontSize: '0.98rem'
                    }}
                  >
                    <CheckCircle2 size={18} color="var(--color-accent)" style={{ flexShrink: 0 }} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </m.div>
          </div>
        </section>
      )}

      {/* Related Engineering Services */}
      <section className="section" style={{ borderTop: '1px solid var(--color-border)', padding: '3.5rem 0' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: '1rem', marginBottom: '1.5rem' }}>
            <div>
              <span className="mono-label">EXPLORE FURTHER</span>
              <h2 style={{ fontSize: '1.5rem', marginBottom: 0 }}>Related Engineering Services</h2>
            </div>
            <Link to="/case-studies" style={{ color: 'var(--color-accent)', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', textDecoration: 'underline' }}>
              View Architecture Case Studies
            </Link>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
            {siblingServices.map(([id, item]) => (
              <Link
                key={id}
                to={`/services/${id}`}
                className="cap-tag"
                style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem', textDecoration: 'none', padding: '0.55rem 0.95rem' }}
              >
                {item.title} <ArrowUpRight size={14} />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section cta-section" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
        <div className="container">
          <m.div initial={false} whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2>Ready to Build or Modernize?</h2>
            <p style={{ maxWidth: '620px', margin: '0 auto 2rem' }}>
              Let&apos;s discuss how I can architect, build, and deliver {service.title} for your team.
            </p>
            <div className="hero-buttons" style={{ justifyContent: 'center' }}>
              <Link to="/#contact" className="btn btn-primary" style={{ padding: '1rem 2.25rem', fontSize: '1.05rem' }}>
                Book a Consultation
              </Link>
              <Link to="/modernization-lab" className="btn btn-outline" style={{ padding: '1rem 2.25rem', fontSize: '1.05rem' }}>
                View Modernization Lab
              </Link>
            </div>
          </m.div>
        </div>
      </section>
    </div>
  );
};

export default ServicePage;
