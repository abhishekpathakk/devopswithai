import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { BrainCircuit, Moon, Sun, Search, Menu, X } from 'lucide-react';
import Home from './pages/Home';
import ServicePage from './pages/ServicePage';
import IndustrialTrainingPage from './pages/IndustrialTrainingPage';
import About from './pages/About';
import ModernizationLab from './pages/ModernizationLab';
import Careers from './pages/Careers';
import CaseStudies from './pages/CaseStudies';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';
import SearchModal from './components/SearchModal';
import './index.css';

function App() {
  const [theme, setTheme] = useState('dark'); // Default to dark
  const [scrolled, setScrolled] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false); // Mobile menu state
  const location = useLocation();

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

  // Check if we are on the home page for anchor links
  const isHome = location.pathname === '/';

  return (
    <div className="app">
      <SearchModal isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />
      
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
        <div className="container nav-container">
          <Link to="/" className="logo" onClick={() => setIsMenuOpen(false)}>
            <BrainCircuit size={28} />
            <span style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.1' }}>
              <span>Abhishek Pathak</span>
              <span style={{ fontSize: '0.7rem', fontWeight: '500', color: 'var(--color-text-secondary)', letterSpacing: '0.05em', textTransform: 'uppercase' }}>DevOps & AI</span>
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
          <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
            {isHome ? (
              <>
            <Link to="/modernization-lab" className="nav-link" onClick={() => setIsMenuOpen(false)}>Modernization Lab</Link>
            <Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About Us</Link>
            <Link to="/careers" className="nav-link" onClick={() => setIsMenuOpen(false)}>Careers</Link>
            <Link to="/industrial-training" className="nav-link" style={{ color: 'var(--color-accent)' }} onClick={() => setIsMenuOpen(false)}>Industrial Training</Link>
              </>
            ) : (
              <>
                <Link to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>Home</Link>
                <Link to="/modernization-lab" className="nav-link" onClick={() => setIsMenuOpen(false)}>Modernization Lab</Link>
                <Link to="/about" className="nav-link" onClick={() => setIsMenuOpen(false)}>About Us</Link>
                <Link to="/careers" className="nav-link" onClick={() => setIsMenuOpen(false)}>Careers</Link>
                <Link to="/industrial-training" className="nav-link" style={{ color: 'var(--color-accent)' }} onClick={() => setIsMenuOpen(false)}>Industrial Training</Link>
              </>
            )}
            
            <button onClick={() => setIsSearchOpen(true)} className="btn btn-outline" style={{ padding: '0.5rem', borderRadius: '50%', border: 'none' }} aria-label="Search">
              <Search size={20} />
            </button>
            <Link
              to="/#contact"
              className="btn btn-primary"
              style={{ padding: '0.5rem 1.25rem' }}
              onClick={() => {
                setIsMenuOpen(false);
                if (isHome) {
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                }
              }}
            >
              Contact Us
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
          <Route path="/services/:serviceId" element={<ServicePage />} />
          <Route path="/industrial-training" element={<IndustrialTrainingPage />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/case-studies" element={<CaseStudies />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-of-service" element={<TermsOfService />} />
        </Routes>
      </main>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-logo">Abhishek Pathak<br/><span style={{fontSize: '1rem', color: 'var(--color-text-secondary)'}}>DevOps & AI</span></div>
              <p style={{ color: '#a0a0a0', fontSize: '0.95rem' }}>
                Build Faster. Modernize Smarter. Engineer Better. AI-driven application development, legacy modernization, and cloud engineering by Abhishek Pathak.
              </p>
            </div>
            <div>
              <div className="footer-title">Capabilities</div>
              <div className="footer-links">
                <Link to="/services/app-development" className="footer-link">AI-Driven App Dev</Link>
                <Link to="/services/modernization" className="footer-link">Legacy Modernization</Link>
                <Link to="/services/rapid-mvp" className="footer-link">Rapid MVP</Link>
                <Link to="/services/devops-cloud" className="footer-link">DevOps &amp; Cloud</Link>
                <Link to="/modernization-lab" className="footer-link">Modernization Lab</Link>
              </div>
            </div>
            <div>
              <div className="footer-title">Company</div>
              <div className="footer-links">
                <Link to="/about" className="footer-link">About Us</Link>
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
            <div>&copy; {new Date().getFullYear()} Abhishek Pathak. All rights reserved.</div>
            <div>Remote • Global</div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
