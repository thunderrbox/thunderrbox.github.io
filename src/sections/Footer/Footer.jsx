import { PERSONAL_INFO } from '../../data/personalInfo.js';
import './Footer.css';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer-content">
        <div className="footer-top">
          <a href="#hero" className="footer-logo">AR.</a>
          
          <div className="footer-links">
            <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer">GitHub</a>
            <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
            <a href={PERSONAL_INFO.leetcode} target="_blank" rel="noopener noreferrer">LeetCode</a>
          </div>
          
          <button className="footer-back-top" onClick={scrollToTop}>
            ↑ Top
          </button>
        </div>
        
        <div className="footer-divider" />

        <div className="footer-bottom">
          <p className="footer-name">{PERSONAL_INFO.name}</p>
          <p className="footer-details">
            <span>{PERSONAL_INFO.email}</span>
            <span className="footer-dot">•</span>
            <span>{PERSONAL_INFO.phone}</span>
            <span className="footer-dot">•</span>
            <span>{PERSONAL_INFO.location}</span>
          </p>
          <p className="footer-copy">© {new Date().getFullYear()} All rights reserved. Building fast, scalable systems.</p>
        </div>
      </div>
    </footer>
  );
}
