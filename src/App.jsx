import { lazy, Suspense, useEffect, useState } from 'react';
import { Routes, Route, Link, useLocation, useNavigate } from 'react-router-dom';
import { BrainCircuit, Search, Menu, X } from 'lucide-react';
import Home from './pages/Home';
import ServicePage from './pages/ServicePage';
import Services from './pages/Services';
import IndustrialTrainingPage from './pages/IndustrialTrainingPage';
import About from './pages/About';
import ModernizationLab from './pages/ModernizationLab';
import Careers from './pages/Careers';
import CaseStudies from './pages/CaseStudies';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import NotFound from './pages/NotFound';
import { LazyMotion, domAnimation } from 'framer-motion';
import useRouteSeo from './seo/useRouteSeo';
import {
  computeCrackPlanReadiness,
  computeStudentScore,
  hydratePortalState,
  signOutStudent,
} from './utils/portalStorage';
import './index.css';

const SearchModal = lazy(() => import('./components/SearchModal'));
const PortalAccountBar = lazy(() => import('./components/portal/PortalAccountBar'));
const StudentPortal = lazy(() => import('./pages/StudentPortal'));
const showStudentPortal = import.meta.env.VITE_HIDE_STUDENT_PORTAL !== 'true';

function App() {
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [portalState, setPortalState] = useState({ currentUser: null, progress: null });
  const location = useLocation();
  const navigate = useNavigate();

  useRouteSeo();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', 'dark');
  }, []);

  useEffect(() => {
    const syncPortal = () => {
      const next = hydratePortalState();
      setPortalState({ currentUser: next.currentUser, progress: next.progress });
    };
    syncPortal();
    window.addEventListener('dwai-portal-change', syncPortal);
    window.addEventListener('storage', syncPortal);
    return () => {
      window.removeEventListener('dwai-portal-change', syncPortal);
      window.removeEventListener('storage', syncPortal);
    };
  }, []);

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const timer = setTimeout(() => {
        const el = document.getElementById(targetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      }, 80);
      return () => clearTimeout(timer);
    }
  }, [location.pathname, location.hash]);

  const isHome = location.pathname === '/';

  return (
    <LazyMotion features={domAnimation}>
    <div className="app">
      {isSearchOpen && (
        <Suspense fallback={null}>
          <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
        </Suspense>
      )}

      {/* Navigation */}
      <nav aria-label="Primary" className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <Link to="/" className="logo" onClick={() => setIsMenuOpen(false)}>
            <BrainCircuit size={28} />
            <span style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
              <span>Abhishek Pathak</span>
              <span style={{ fontSize: '0.78rem', fontWeight: '500', color: 'var(--color-text-secondary)' }}>DevOps with AI</span>
            </span>
          </Link>

          <button
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          {isMenuOpen && (
            <button
              type="button"
              className="mobile-menu-backdrop"
              onClick={() => setIsMenuOpen(false)}
              aria-label="Close navigation menu"
            />
          )}
          <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            {isHome ? (
              <>
                <Link to="/services" className="nav-link" onClick={() => setIsMenuOpen(false)}>Services</Link>
                <Link to="/modernization-lab" className="nav-link" onClick={() => setIsMenuOpen(false)}>Modernization Lab</Link>
                <Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About</Link>
                <Link to="/careers" className="nav-link" onClick={() => setIsMenuOpen(false)}>Careers</Link>
                <Link to="/industrial-training" className="nav-link" style={{ color: 'var(--color-accent)' }} onClick={() => setIsMenuOpen(false)}>Training</Link>
                {showStudentPortal && <Link to="/student-portal" className="nav-link" onClick={() => setIsMenuOpen(false)}>Student Portal</Link>}
              </>
            ) : (
              <>
                <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
                <Link to="/services" className="nav-link" onClick={() => setIsMenuOpen(false)}>Services</Link>
                <Link to="/modernization-lab" className="nav-link" onClick={() => setIsMenuOpen(false)}>Modernization Lab</Link>
                <Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About</Link>
                <Link to="/careers" className="nav-link" onClick={() => setIsMenuOpen(false)}>Careers</Link>
                <Link to="/industrial-training" className="nav-link" style={{ color: 'var(--color-accent)' }} onClick={() => setIsMenuOpen(false)}>Training</Link>
                {showStudentPortal && <Link to="/student-portal" className="nav-link" onClick={() => setIsMenuOpen(false)}>Student Portal</Link>}
              </>
            )}

            <button
              onClick={() => {
                setIsMenuOpen(false);
                setIsSearchOpen(true);
              }}
              className="btn btn-outline nav-search-btn"
              aria-label="Search"
            >
              <Search size={18} />
            </button>
            {showStudentPortal && portalState.currentUser && (
              <Suspense fallback={null}>
                <PortalAccountBar
                  key={portalState.currentUser.id}
                  currentUser={portalState.currentUser}
                  progress={portalState.progress}
                  studentScore={computeStudentScore(portalState.progress)}
                  readinessPct={computeCrackPlanReadiness(portalState.progress).readinessPct}
                  onNavigateTab={(tab) => {
                    setIsMenuOpen(false);
                    navigate(`/student-portal?tab=${encodeURIComponent(tab)}`);
                  }}
                  onSignOut={() => {
                    setIsMenuOpen(false);
                    signOutStudent();
                  }}
                />
              </Suspense>
            )}
            <Link
              to="/#contact"
              className="btn btn-primary nav-cta-btn"
              onClick={() => {
                setIsMenuOpen(false);
                if (isHome) {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Contact
            </Link>
          </div>
        </div>
      </nav>

      {/* Main Content Area handled by React Router */}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/modernization-lab" element={<ModernizationLab />} />
          <Route path="/services" element={<Services />} />
          <Route path="/services/:serviceId" element={<ServicePage />} />
          <Route path="/industrial-training" element={<IndustrialTrainingPage />} />
          {showStudentPortal && <Route path="/student-portal" element={<Suspense fallback={null}><StudentPortal /></Suspense>} />}
          <Route path="/careers" element={<Careers />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-logo">Abhishek Pathak<br /><span style={{ fontSize: '1rem', color: 'var(--color-text-secondary)' }}>DevOps with AI</span></div>
              <p style={{ color: 'var(--color-text-secondary)', fontSize: '0.95rem' }}>
                DevOps, cloud and software modernization work by Abhishek Pathak, plus hands-on industrial training for engineers starting out.
              </p>
            </div>
            <div>
              <div className="footer-title">Services</div>
              <div className="footer-links">
                <Link to="/services" className="footer-link">All services</Link>
                <Link to="/services/app-development" className="footer-link">Application development</Link>
                <Link to="/services/modernization" className="footer-link">Legacy apps and websites</Link>
                <Link to="/services/rapid-mvp" className="footer-link">Rapid prototyping and MVPs</Link>
                <Link to="/services/devops-cloud" className="footer-link">DevOps and cloud engineering</Link>
                <Link to="/modernization-lab" className="footer-link">Modernization Lab</Link>
              </div>
            </div>
            <div>
              <div className="footer-title">Company</div>
              <div className="footer-links">
                <Link to="/about" className="footer-link">About</Link>
                {showStudentPortal && <Link to="/student-portal" className="footer-link">Student Portal</Link>}
                <Link to="/case-studies" className="footer-link">Case Studies</Link>
                <Link to="/careers" className="footer-link">Careers</Link>
                <Link
                  to="/#contact"
                  className="footer-link"
                  onClick={() => {
                    if (isHome) {
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }
                  }}
                >
                  Contact
                </Link>
              </div>
            </div>
            <div>
              <div className="footer-title">Legal</div>
              <div className="footer-links">
                <Link to="/privacy-policy" className="footer-link">Privacy Policy</Link>
                <Link to="/terms-of-service" className="footer-link">Terms of Service</Link>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <div>&copy; <span suppressHydrationWarning>{new Date().getFullYear()}</span> Abhishek Pathak. All rights reserved.</div>
            <div>Remote • Global</div>
          </div>
        </div>
      </footer>
    </div>
    </LazyMotion>
  );
}

export default App;
