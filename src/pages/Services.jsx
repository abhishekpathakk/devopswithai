import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { servicesData } from '../data/servicesData';

const GROUPS = [
  { title: 'DevOps and cloud', ids: ['devops-cloud', 'cloud-migration', 'db-migration'] },
  { title: 'Modernization and delivery', ids: ['modernization', 'app-development', 'rapid-mvp'] },
  { title: 'Data and AI', ids: ['ai', 'mlops', 'dataops'] },
];

const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="page-plain">
      <section className="container page-plain-intro">
        <h1 className="text-display">Services</h1>
        <p>
          Consulting and hands-on delivery for teams that need to ship reliably. I lead the work
          myself as a tech lead and solution architect, with a small team when the job needs one.
        </p>
      </section>

      {GROUPS.map((group) => (
        <section key={group.title} className="container service-block services-group">
          <h2>{group.title}</h2>
          <ul className="service-list">
            {group.ids.map((id) => (
              <li key={id}>
                <h3>
                  <Link to={`/services/${id}`} className="services-link">{servicesData[id].title}</Link>
                </h3>
                <p>{servicesData[id].summary}</p>
              </li>
            ))}
          </ul>
        </section>
      ))}

      <section className="container service-block">
        <p className="page-plain-next">
          Not sure which one fits?{' '}
          <Link to="/#contact" className="home-inline-link">Tell me about your project</Link> and
          I&apos;ll point you in the right direction, or see the{' '}
          <Link to="/case-studies" className="home-inline-link">case studies</Link>.
        </p>
      </section>
    </div>
  );
};

export default Services;
