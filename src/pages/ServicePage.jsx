import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { servicesData } from '../data/servicesData';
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

  return (
    <div className="page-plain">
      <section className="container page-plain-intro">
        <nav aria-label="Breadcrumb" className="service-breadcrumb">
          <ol>
            <li><Link to="/">Home</Link></li>
            <li aria-hidden="true">/</li>
            <li><Link to="/services">Services</Link></li>
            <li aria-hidden="true">/</li>
            <li aria-current="page">{service.title}</li>
          </ol>
        </nav>
        <h1 className="text-display">{service.title}</h1>
        <p>{service.description}</p>
      </section>

      <section className="container service-block">
        <h2>What this covers</h2>
        <ul className="service-list">
          {service.features.map((feature) => (
            <li key={feature.title}>
              <h3>{feature.title}</h3>
              <p>{feature.desc}</p>
            </li>
          ))}
        </ul>
      </section>

      {service.deliverables && (
        <section className="container service-block">
          <h2>What you get at the end</h2>
          <ul className="service-deliverables">
            {service.deliverables.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="service-note">
            Every change is tested and reviewed by an AI agent, approved by an engineer, and only then
            released automatically.
          </p>
        </section>
      )}

      <section className="container service-block">
        <h2>Other services</h2>
        <ul className="service-related">
          {siblingServices.map(([id, item]) => (
            <li key={id}>
              <Link to={`/services/${id}`} className="home-inline-link">{item.title}</Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="container service-block">
        <p className="page-plain-next">
          Want to talk about this for your team?{' '}
          <Link to="/#contact" className="home-inline-link">Get in touch</Link> or read the{' '}
          <Link to="/case-studies" className="home-inline-link">case studies</Link>.
        </p>
      </section>
    </div>
  );
};

export default ServicePage;
