import { ArrowLeft, Compass, FlaskConical, Server } from 'lucide-react';
import { Link } from 'react-router-dom';

const NotFound = () => {
  return (
    <div style={{ paddingTop: '120px', paddingBottom: '6rem' }}>
      <section className="container" style={{ maxWidth: '760px', textAlign: 'center' }}>
        <span className="mono-label">404 // ROUTE NOT FOUND</span>
        <h1 className="text-display" style={{ marginBottom: '1.25rem' }}>
          Page Not Found
        </h1>
        <p
          style={{
            fontSize: '1.1rem',
            color: 'var(--color-text-secondary)',
            maxWidth: '600px',
            margin: '0 auto 2.5rem',
          }}
        >
          The page you requested does not exist or may have moved. Explore our engineering
          services, interactive Modernization Lab blueprints, or return home.
        </p>

        <div className="hero-buttons" style={{ justifyContent: 'center' }}>
          <Link to="/" className="btn btn-primary" style={{ gap: '0.5rem' }}>
            <ArrowLeft size={17} /> Return Home
          </Link>
          <Link to="/services/devops-cloud" className="btn btn-outline" style={{ gap: '0.5rem' }}>
            <Server size={17} /> DevOps &amp; Cloud
          </Link>
          <Link to="/modernization-lab" className="btn btn-outline" style={{ gap: '0.5rem' }}>
            <FlaskConical size={17} /> Modernization Lab
          </Link>
          <Link to="/case-studies" className="btn btn-outline" style={{ gap: '0.5rem' }}>
            <Compass size={17} /> Case Studies
          </Link>
        </div>
      </section>
    </div>
  );
};

export default NotFound;
