import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineSparkles, HiOutlineMenu, HiOutlineX } from 'react-icons/hi';
import './Navbar.css';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'navbar--scrolled' : ''}`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: [0.34, 1.56, 0.64, 1] }}
    >
      <div className="navbar__inner container-wide">
        <Link to="/" className="navbar__logo" id="nav-logo">
          <div className="navbar__logo-icon">
            <HiOutlineSparkles />
          </div>
          <span className="navbar__logo-text">
            Resume<span className="gradient-text-2">AI</span>
          </span>
        </Link>

        <div className="navbar__links">
          <Link
            to="/"
            className={`navbar__link ${location.pathname === '/' ? 'navbar__link--active' : ''}`}
            id="nav-home"
          >
            Home
          </Link>
          <Link
            to="/builder"
            className={`navbar__link ${location.pathname === '/builder' ? 'navbar__link--active' : ''}`}
            id="nav-builder"
          >
            Builder
          </Link>
          <Link
            to="/workspace"
            className={`navbar__link ${location.pathname === '/workspace' ? 'navbar__link--active' : ''}`}
            id="nav-workspace"
          >
            AI Workspace
          </Link>
          <Link
            to="/interview"
            className={`navbar__link ${location.pathname === '/interview' ? 'navbar__link--active' : ''}`}
            id="nav-interview"
          >
            Interview
          </Link>
          <Link
            to="/preview"
            className={`navbar__link ${location.pathname === '/preview' ? 'navbar__link--active' : ''}`}
            id="nav-preview"
          >
            Preview
          </Link>
          <Link
            to="/portfolio"
            className={`navbar__link ${location.pathname === '/portfolio' ? 'navbar__link--active' : ''}`}
            id="nav-portfolio"
          >
            Portfolio
          </Link>
        </div>

        <div className="navbar__actions">
          <Link to="/workspace" className="btn btn-primary btn-sm" id="nav-get-started">
            Get Started
          </Link>
        </div>

        <button
          className="navbar__mobile-toggle"
          onClick={() => setMobileOpen(!mobileOpen)}
          id="nav-mobile-toggle"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <HiOutlineX /> : <HiOutlineMenu />}
        </button>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="navbar__mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <Link to="/" className="navbar__mobile-link" id="nav-mobile-home">Home</Link>
            <Link to="/workspace" className="navbar__mobile-link" id="nav-mobile-workspace">AI Workspace</Link>
            <Link to="/builder" className="navbar__mobile-link" id="nav-mobile-builder">Builder</Link>
            <Link to="/interview" className="navbar__mobile-link" id="nav-mobile-interview">Interview</Link>
            <Link to="/preview" className="navbar__mobile-link" id="nav-mobile-preview">Preview</Link>
            <Link to="/portfolio" className="navbar__mobile-link" id="nav-mobile-portfolio">Portfolio</Link>
            <Link to="/workspace" className="btn btn-primary" style={{ marginTop: '0.5rem' }} id="nav-mobile-get-started">
              Get Started
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}
