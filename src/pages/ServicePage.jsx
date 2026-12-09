import { useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import { Link, useParams } from 'react-router-dom';
import { servicesData } from '../data/servicesData';
import NeuralBackground from '../components/NeuralBackground';

const ServicePage = () => {
  const { serviceId } = useParams();
  const service = servicesData[serviceId];

  useEffect(() => {
    window.scrollTo(0, 0);
    if (service) {
      document.title = `${service.title} | Abhishek Pathak — DevOps with AI`;
    }
  }, [serviceId, service]);

  if (!service) {
    return (
      <div className="section container" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column' }}>
        <h2>Service Not Found</h2>
        <Link to="/" className="btn btn-primary" style={{ marginTop: '2rem' }}>Return Home</Link>
      </div>
    );
  }

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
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
          <motion.div initial="hidden" animate="visible" variants={staggerContainer} style={{ maxWidth: '820px' }}>
            <Link to="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.5rem', marginBottom: '2rem', color: 'var(--color-text-secondary)', fontWeight: 500 }}>
              <ArrowLeft size={18} /> Back to Home
            </Link>
            <motion.h1 variants={fadeInUp} className="text-display" style={{ marginBottom: '1.5rem' }}>{service.title}</motion.h1>
            <motion.p variants={fadeInUp} style={{ fontSize: '1.25rem' }}>{service.description}</motion.p>
          </motion.div>
        </div>
      </section>

      {/* Capabilities / Features */}
      <section className="section">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="services-grid">
            {service.features.map((feature, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="service-card" style={{ padding: '2.5rem 2rem' }}>
                <CheckCircle2 size={32} color="var(--color-accent)" style={{ marginBottom: '1.25rem' }} />
                <h3 style={{ fontSize: '1.25rem', marginBottom: '0.85rem' }}>{feature.title}</h3>
                <p style={{ fontSize: '1rem', marginBottom: 0 }}>{feature.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Deliverables & Quality Standard */}
      {service.deliverables && (
        <section className="section" style={{ backgroundColor: 'var(--color-bg-secondary)' }}>
          <div className="container">
            <motion.div
              initial="hidden"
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
            </motion.div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section cta-section">
        <div className="container">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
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
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default ServicePage;
