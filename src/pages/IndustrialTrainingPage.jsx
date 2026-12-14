import { useEffect, useState } from 'react';
import IndustrialTraining from '../components/IndustrialTraining';
import { m } from 'framer-motion';
import { PROGRAMS, BATCH_SCHEDULE } from '../data/programs';

const IndustrialTrainingPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    college: '',
    year: '3rd Year',
    program: PROGRAMS[0].name
  });
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // "Contact for dates and syllabus" on a program card: pick that program and open the form.
  useEffect(() => {
    const selectProgram = (e) => {
      setFormData((prev) => ({ ...prev, program: e.detail }));
      setSubmitted(false);
      document.getElementById('enroll')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      setTimeout(() => document.getElementById('training-name')?.focus({ preventScroll: true }), 450);
    };
    window.addEventListener('dwai-select-program', selectProgram);
    return () => window.removeEventListener('dwai-select-program', selectProgram);
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const webhookUrl =
      import.meta.env.VITE_TRAINING_WEBHOOK_URL ||
      'https://53ky6bcalhclxal32iwopxvqym0gaqyl.lambda-url.us-east-1.on.aws/';

    setIsSubmitting(true);
    try {
      const res = await fetch(webhookUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          ...formData,
          submittedAt: new Date().toISOString()
        })
      });

      if (res.ok) {
        setSubmitted(true);
      } else {
        console.error('Enrollment failed', await res.text());
        alert('There was an error submitting your form. Please try again.');
      }
    } catch (error) {
      console.error('Network error during enrollment', error);
      alert('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div>
      {/* Reusing the IndustrialTraining component for the upper content */}
      <IndustrialTraining />

      {/* Enrollment Form Section */}
      <section id="enroll" className="section" style={{ backgroundColor: 'var(--color-bg-secondary)', padding: '6rem 0' }}>
        <div className="container">
          <div style={{ maxWidth: '600px', margin: '0 auto' }}>
            <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
              <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Apply for the next batch</h2>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '1.1rem' }}>{BATCH_SCHEDULE} Leave your details and I'll email you the next batch date, timings and syllabus.</p>
            </div>

            {submitted ? (
              <m.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="glass-panel" 
                style={{ padding: '3rem', textAlign: 'center', borderRadius: '16px', border: '1px solid var(--color-accent)' }}
              >
                <h3 style={{ color: 'var(--color-accent)', marginBottom: '1rem', fontSize: '2rem' }}>Application Received!</h3>
                <p>We've received your enrollment details. Our team will contact you shortly.</p>
              </m.div>
            ) : (
              <m.form 
                initial={false}
                animate={{ opacity: 1, y: 0 }}
                onSubmit={handleSubmit}
                className="glass-panel" 
                style={{ padding: '3rem', borderRadius: '16px', display: 'flex', flexDirection: 'column', gap: '1.5rem' }}
              >
                <div>
                  <label htmlFor="training-program" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Program</label>
                  <select id="training-program" name="program" value={formData.program} onChange={handleChange} className="form-input" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
                    {PROGRAMS.map((p) => <option key={p.id} value={p.name}>{p.name}</option>)}
                  </select>
                </div>

                <div>
                  <label htmlFor="training-name" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Full Name</label>
                  <input id="training-name" type="text" name="name" required value={formData.name} onChange={handleChange} className="form-input" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }} />
                </div>
                
                <div>
                  <label htmlFor="training-email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Email Address</label>
                  <input id="training-email" type="email" name="email" required value={formData.email} onChange={handleChange} className="form-input" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }} />
                </div>

                <div>
                  <label htmlFor="training-phone" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Phone Number</label>
                  <input id="training-phone" type="tel" name="phone" required value={formData.phone} onChange={handleChange} className="form-input" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }} placeholder="+91" />
                </div>

                <div>
                  <label htmlFor="training-college" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>College / University</label>
                  <input id="training-college" type="text" name="college" required value={formData.college} onChange={handleChange} className="form-input" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }} placeholder="Your college or university" />
                </div>

                <div>
                  <label htmlFor="training-year" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: '500' }}>Current Year</label>
                  <select id="training-year" name="year" value={formData.year} onChange={handleChange} className="form-input" style={{ width: '100%', padding: '1rem', borderRadius: '8px', border: '1px solid var(--color-border)', backgroundColor: 'var(--color-bg-primary)', color: 'var(--color-text-primary)' }}>
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="Graduated">Graduated / Working</option>
                  </select>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="btn btn-primary"
                  style={{ padding: '1.25rem', fontSize: '1.1rem', marginTop: '1rem', opacity: isSubmitting ? 0.7 : 1 }}
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </button>
              </m.form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default IndustrialTrainingPage;
