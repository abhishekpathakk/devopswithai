import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { m } from 'framer-motion';
import { Code, GraduationCap, ArrowRight } from 'lucide-react';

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
              Live, hands-on sessions where you build and deploy the kind of systems companies like TCS and Accenture run, then get help with your resume, mock interviews and referrals.
            </p>
          </div>

          {/* Highlights */}
          <h2 className="text-title" style={{ marginBottom: '1.25rem' }}>Program highlights</h2>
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
              {projects.map((proj, idx) => (
                <div key={idx} className="project-card" style={{ border: '1px solid var(--color-border)', borderRadius: '12px', padding: '2rem', transition: 'all 0.3s', backgroundColor: 'var(--color-bg-secondary)' }}>
                  <Code size={32} color="var(--color-accent)" style={{ marginBottom: '1rem' }} />
                  <h3 style={{ fontSize: '1.3rem', marginBottom: '0.5rem' }}>{proj.title}</h3>
                  <div style={{ color: 'var(--color-accent)', fontSize: '0.9rem', fontWeight: 'bold', marginBottom: '1rem' }}>{proj.tech}</div>
                  <p style={{ color: 'var(--color-text-secondary)', lineHeight: '1.6' }}>{proj.desc}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Student Testimonials & Packages */}
          <div className="student-wall" style={{ padding: '4rem 2rem', backgroundColor: 'rgba(100, 150, 255, 0.05)', borderRadius: '24px', border: '1px solid var(--color-border)' }}>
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
          
          <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginTop: '4rem' }}>
            <button 
              className="btn btn-primary" 
              style={{ padding: '1.25rem 3rem', fontSize: '1.2rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
              onClick={() => document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth' })}
            >
              Enroll in Industrial Training <ArrowRight size={20} />
            </button>
            {showStudentPortal && <Link
              to="/student-portal"
              className="btn btn-outline"
              style={{ padding: '1.25rem 2.25rem', fontSize: '1.1rem', display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}
            >
              Open Student Portal <ArrowRight size={18} />
            </Link>}
          </div>

        </div>
      </section>
    </div>
  );
};

export default IndustrialTraining;
