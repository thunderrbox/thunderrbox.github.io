import { useState, useEffect } from 'react';
import { PERSONAL_INFO } from '../../data/personalInfo.js';
import { useScrollProgress } from '../../hooks/useScrollProgress.js';
import Magnetic from '../Magnetic/Magnetic.jsx';
import './Navbar.css';

const NAV_LINKS = [
  { label: 'About',        href: '#about' },
  { label: 'Projects',     href: '#projects' },
  { label: 'GitHub',       href: '#github' },
  { label: 'Skills',       href: '#skills' },
  { label: 'Experience',   href: '#experience' },
  { label: 'Achievements', href: '#achievements' },
  { label: 'Contact',      href: '#contact' },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState('dark');
  const progress = useScrollProgress();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const saved = localStorage.getItem('theme') || 'dark';
    setTheme(saved);
    document.documentElement.setAttribute('data-theme', saved);
  }, []);

  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.setAttribute('data-theme', next);
    localStorage.setItem('theme', next);
  };

  return (
    <>
      {/* Scroll progress bar */}
      <div className="scroll-progress" style={{ width: `${progress}%` }} />

      <nav className={`navbar ${scrolled ? 'scrolled' : ''}`} id="navbar">
        <a href="#hero" className="nav-logo">
          <span className="logo-name">AR</span>
          <span className="logo-dot">.</span>
        </a>

        {/* Desktop Links */}
        <div className="nav-desktop-links">
          {NAV_LINKS.map(l => (
            <Magnetic key={l.href} strength={0.3}>
              <a href={l.href} className="nav-desktop-link">{l.label}</a>
            </Magnetic>
          ))}
        </div>

        <div className="nav-right">
          <Magnetic strength={0.2}>
            <a href={PERSONAL_INFO.resumePdf} className="nav-resume-btn" download="Abhijeet_Singh_Rana_Resume.pdf">
              Resume <span style={{ marginLeft: '4px' }}>↓</span>
            </a>
          </Magnetic>

          <a href="#terminal" className="nav-icon-btn" aria-label="Open Terminal Playground">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="4 17 10 11 4 5" />
              <line x1="12" y1="19" x2="20" y2="19" />
            </svg>
          </a>

          <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
            <span className="theme-icon">{theme === 'dark' ? '☀' : '◑'}</span>
          </button>
          <button
            className={`hamburger ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(o => !o)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </nav>

      {/* Full-screen overlay menu */}
      <div className={`nav-overlay ${menuOpen ? 'open' : ''}`}>
        <div className="nav-overlay-content">
          <div className="nav-overlay-links">
            {NAV_LINKS.map((l, i) => (
              <a
                key={l.href}
                href={l.href}
                className="nav-overlay-link"
                style={{ animationDelay: `${0.05 + i * 0.06}s` }}
                onClick={() => setMenuOpen(false)}
              >
                <span className="nav-link-number">0{i + 1}</span>
                <span className="nav-link-text">{l.label}</span>
                <span className="nav-link-arrow">→</span>
              </a>
            ))}
          </div>

          <div className="nav-overlay-footer">
            <a
              href={PERSONAL_INFO.resumePdf}
              className="btn-primary"
              download="Abhijeet_Singh_Rana_Resume.pdf"
              onClick={() => setMenuOpen(false)}
            >
              Download Resume ↓
            </a>
            <div className="nav-overlay-socials">
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer">GitHub</a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href={PERSONAL_INFO.leetcode} target="_blank" rel="noopener noreferrer">LeetCode</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
