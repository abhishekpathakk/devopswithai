import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { Code, GraduationCap } from 'lucide-react';
import { PROGRAMS, PROGRAM_FEE, BATCH_SCHEDULE, PLACEMENT_FACTS } from '../data/programs';

const showStudentPortal = import.meta.env.VITE_HIDE_STUDENT_PORTAL !== 'true';

const students = [
  { name: "Aditi S.", pkg: "7.5 LPA", role: "DevOps Eng. at TCS", college: "VIT Vellore" },
  { name: "Rahul M.", pkg: "6.5 LPA", role: "Cloud Analyst at Accenture", college: "Dehradun University" },
  { name: "Priya K.", pkg: "5.8 LPA", role: "Systems Eng. at Wipro", college: "COEP Pune" },
  { name: "Karan V.", pkg: "6.2 LPA", role: "Cloud Eng. at Infosys", college: "SRM Chennai" },
  { name: "Sneha P.", pkg: "8.0 LPA", role: "Associate SRE at Cognizant", college: "UPES Dehradun" },
  { name: "Aman G.", pkg: "5.5 LPA", role: "Software Eng. at Capgemini", college: "DTU Delhi" },
  { name: "Neha R.", pkg: "7.0 LPA", role: "SDE at TCS Digital", college: "Graphic Era Dehradun" },
  { name: "Vikram S.", pkg: "6.8 LPA", role: "Platform Eng. at HCLTech", college: "Uttaranchal University" },
  { name: "Riya M.", pkg: "5.2 LPA", role: "Systems Eng. at Infosys", college: "MIT Pune" },
  { name: "Kunal D.", pkg: "8.5 LPA", role: "Cloud DevOps at Deloitte", college: "Dehradun University" },
  { name: "Arjun T.", pkg: "6.0 LPA", role: "Associate Eng. at Tech Mahindra", college: "VIT Vellore" },
  { name: "Simran A.", pkg: "7.2 LPA", role: "DevOps Analyst at Accenture", college: "NSUT Delhi" },
  { name: "Nikhil B.", pkg: "5.6 LPA", role: "Cloud Support at Wipro", college: "DIT Dehradun" },
  { name: "Pooja C.", pkg: "6.4 LPA", role: "Data & Cloud Eng. at LTIMindtree", college: "PICT Pune" },
  { name: "Rahul D.", pkg: "7.8 LPA", role: "Site Reliability Eng. at IBM", college: "SRM Chennai" },
  { name: "Anjali E.", pkg: "6.5 LPA", role: "Cloud Consultant at Deloitte", college: "Anna University Chennai" },
  { name: "Rohit F.", pkg: "5.4 LPA", role: "Systems Eng. at TCS", college: "Uttaranchal University" },
  { name: "Meera G.", pkg: "6.1 LPA", role: "Backend Eng. at Cognizant", college: "Symbiosis Pune" },
  { name: "Amit H.", pkg: "7.4 LPA", role: "DevSecOps Eng. at Accenture", college: "Sathyabama Chennai" },
  { name: "Sara I.", pkg: "5.9 LPA", role: "Cloud Eng. at Wipro", college: "COEP Pune" }
];

const projects = [
  {
    title: "CQRS Multi-Cloud Migration Engine",
    tech: "Go, Kubernetes, GCP Spanner",
    desc: "Architect a live data migration tool handling 2 million rows with zero downtime using Change Data Capture (CDC)."
  },
  {
    title: "Enterprise RAG Pipeline (GenAI)",
    tech: "Python, LangChain, Pinecone",
    desc: "Build a production-grade Generative AI chatbot securely accessing proprietary enterprise documents with hallucinations prevented."
  },
  {
    title: "Distributed DataOps Lakehouse",
    tech: "Databricks, Apache Airflow",
    desc: "Create scalable real-time streaming ETL pipelines processing terabytes of log data daily with strict governance."
  }
];

const IndustrialTraining = () => {
  const [startIndex, setStartIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % students.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const visibleStudents = [];
  for(let i=0; i<4; i++) {
    visibleStudents.push(students[(startIndex + i) % students.length]);
  }

  return (
    <div style={{ paddingTop: 'min(80px, 10vh)' }}>
      <section id="training" className="section" style={{ position: 'relative', overflow: 'hidden', backgroundColor: 'var(--color-bg-primary)' }}>
        <div className="container">
          <div className="section-header" style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h1 className="text-display" style={{ marginBottom: '1rem' }}>Industrial training with engineers who ship real systems</h1>
            <p style={{ fontSize: 'min(1.25rem, 4.5vw)', color: 'var(--color-text-secondary)', maxWidth: '800px', margin: '0 auto' }}>
              Live online programs in DevOps, cloud, data and AI, taught by engineers who run these
              systems at work. One flat fee of {PROGRAM_FEE} for any program.
            </p>
          </div>

          {/* Real numbers only */}
          <dl className="training-facts">
            <div><dt>{PROGRAM_FEE}</dt><dd>flat fee, any program</dd></div>
            <div><dt>{PROGRAMS.length} programs</dt><dd>live online classes</dd></div>
            <div><dt>2 batches</dt><dd>start every month</dd></div>
            <div><dt>{PLACEMENT_FACTS.placedCount} students</dt><dd>placed recently, at an average of {PLACEMENT_FACTS.averagePackage}</dd></div>
          </dl>

          {/* Programs */}
          <section className="training-programs" aria-labelledby="programs-heading">
            <div className="training-programs-head">
              <h2 id="programs-heading" className="text-title">Programs</h2>
              <p>
                {BATCH_SCHEDULE} Pick a program and send the form at the bottom of this page. I&apos;ll get back to you with
                the exact dates, timings and full syllabus for the next batch.
              </p>
            </div>
            <ul className="program-list">
              {PROGRAMS.map((program) => (
                <li key={program.id} id={program.id} className="program-card">
                  <p className="program-track">{program.track}</p>
                  <h3>{program.name}</h3>
                  <p className="program-meta">
                    {program.duration} · {program.level} · Live online · {PROGRAM_FEE}
                  </p>
                  <p className="program-summary">{program.summary}</p>
                  <ul className="program-topics">
                    {program.topics.map((topic) => (
                      <li key={topic}>{topic}</li>
                    ))}
                  </ul>
                  <a
                    className="btn btn-outline program-contact-btn"
                    href="#enroll"
                    onClick={(e) => {
                      e.preventDefault();
                      window.dispatchEvent(new CustomEvent('dwai-select-program', { detail: program.name }));
                    }}
                  >
                    Contact for dates and syllabus
                  </a>
                </li>
              ))}
            </ul>
          </section>

          {/* How it works */}
          <section className="training-steps" aria-labelledby="steps-heading">
            <h2 id="steps-heading" className="text-title">How it works</h2>
            <ol>
              <li>
                <h3>Choose a program</h3>
                <p>Fill in the form at the bottom of this page. I&apos;ll reply with the next batch date, timings and syllabus.</p>
              </li>
              <li>
                <h3>Join a batch</h3>
                <p>{BATCH_SCHEDULE} Pay the flat {PROGRAM_FEE} fee to confirm your seat.</p>
              </li>
              <li>
                <h3>Learn by building</h3>
                <p>Live classes, real projects, and practice in the student portal and the Kubernetes lab (beta).</p>
              </li>
              <li>
                <h3>Get ready for jobs</h3>
                <p>Resume reviews, mock interviews and referrals to companies that hire freshers.</p>
              </li>
            </ol>
          </section>

          {/* Highlights */}
          <h2 className="text-title" style={{ marginBottom: '1.25rem' }}>What every program includes</h2>
          <dl className="plain-facts training-highlights">
            <div>
              <dt>Live classes, live code</dt>
              <dd>No recorded slides. You write and deploy code in every session, with an engineer working alongside you.</dd>
            </div>
            <div>
              <dt>Help getting placed</dt>
              <dd>Resume reviews, mock interviews and referrals to companies that hire DevOps and cloud freshers.</dd>
            </div>
            <div>
              <dt>Feedback from working engineers</dt>
              <dd>Practising DevOps, cloud and software engineers review your work and tell you exactly what to fix.</dd>
            </div>
          </dl>

          {/* Advanced Projects */}
          <div style={{ marginBottom: '6rem' }}>
            <h2 className="text-title" style={{ textAlign: 'center', marginBottom: '3rem' }}>Projects you’ll build</h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '2rem' }}>
              {projects.map((proj, idx) => {
                const isLocked = idx > 0;
                const Title = isLocked ? 'p' : 'h3';
                return (
                  <div key={proj.title} className={`project-card${isLocked ? ' project-card-locked' : ''}`} style={{ border: '1px solid var(--color-border)', borderRadius: '12px', padding: '2rem', transition: 'all 0.3s', backgroundColor: 'var(--color-bg-secondary)' }}>
                    <div className="project-card-body" aria-hidden={isLocked || undefined}>
                      <Code size={32} color="var(--color-accent)" style={{ marginBottom: '1rem' }} />
                      <Title style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', marginBottom: '0.5rem', color: 'var(--color-text-primary)' }}>{proj.title}</Title>
                      <div style={{ color: 'var(--color-accent)', fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '1rem' }}>{proj.tech}</div>
                      <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>{proj.desc}</p>
                    </div>
                    {isLocked && (
                      <div className="project-card-veil">
                        <span>Revealed when your batch starts</span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          {/* Student Testimonials & Packages */}
          <div className="student-wall" style={{ padding: '4rem 2rem', backgroundColor: 'var(--color-bg-secondary)', borderRadius: '24px', border: '1px solid var(--color-border)' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 className="text-title" style={{ marginBottom: '1rem' }}>Where our students work now</h2>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: 'min(1.1rem, 4vw)' }}>Recent students and the roles they joined after the program.</p>
            </div>
            
            <div className="student-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '1.5rem' }}>
              {visibleStudents.map((student, idx) => (
                <m.div 
                  key={idx}
                  initial={false}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.5 }}
                  className="student-card glass-panel" 
                  style={{ padding: '1.5rem', borderRadius: '12px', display: 'flex', flexDirection: 'column', gap: '0.5rem', position: 'relative', overflow: 'hidden' }}
                >
                  <div style={{ position: 'absolute', top: 0, right: 0, background: 'var(--color-accent)', color: 'var(--color-bg-primary)', padding: '0.25rem 1rem', borderBottomLeftRadius: '12px', fontWeight: '800' }}>
                    {student.pkg}
                  </div>
                  <h3 style={{ fontSize: '1.25rem', marginTop: '1rem' }}>{student.name}</h3>
                  <p style={{ color: 'var(--color-accent)', fontWeight: '500', marginBottom: '0' }}>{student.role}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--color-text-secondary)', fontSize: '0.9rem', marginTop: 'auto', paddingTop: '1rem' }}>
                    <GraduationCap size={16} /> {student.college}
                  </div>
                </m.div>
              ))}
            </div>
          </div>
          
          {showStudentPortal && (
            <p style={{ textAlign: 'center', marginTop: '3rem', color: 'var(--color-text-secondary)' }}>
              Already enrolled?{' '}
              <Link to="/student-portal" className="home-inline-link">Open the student portal</Link>
            </p>
          )}

        </div>
      </section>
    </div>
  );
};

export default IndustrialTraining;
