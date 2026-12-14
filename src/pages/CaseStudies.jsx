import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { CASE_STUDIES } from '../data/caseStudies';

const CaseStudies = () => {
  useEffect(() => {
    if (window.location.hash) {
      document.getElementById(window.location.hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, []);

  return (
    <div className="page-plain">
      <section className="container page-plain-intro">
        <h1 className="text-display">Case studies</h1>
        <p>
          Three representative examples of the work I lead in retail, logistics and SaaS. Client
          names and confidential details are left out.
        </p>
      </section>

      <section className="container">
        {CASE_STUDIES.map((study) => (
          <article key={study.id} id={study.id} className="case-story">
            <p className="case-story-industry">{study.industry}</p>
            <h2>{study.title}</h2>
            <div className="case-story-body">
              <div>
                <h3>The situation</h3>
                <p>{study.situation}</p>
              </div>
              <div>
                <h3>What I did</h3>
                <ul>
                  {study.work.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div>
                <h3>What changed</h3>
                <p>{study.result}</p>
              </div>
            </div>
          </article>
        ))}

        <p className="page-plain-next">
          Want to see the patterns behind this work?{' '}
          <Link to="/modernization-lab" className="home-inline-link">Open the Modernization Lab</Link>
        </p>
      </section>
    </div>
  );
};

export default CaseStudies;
