import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../../data/personalInfo.js';
import Magnetic from '../../components/Magnetic/Magnetic.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-content">
        {/* Availability pill */}
        <div className="hero-pill">
          <span className="hero-status-dot" />
          Available for Opportunities
        </div>

        {/* Giant name */}
        <h1 className="hero-name">
          <motion.div 
            className="hero-name-line hero-name-first"
            initial={{ opacity: 0, y: 50, rotateX: 45 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.8, delay: 0.1, type: "spring", bounce: 0.3 }}
          >
            {PERSONAL_INFO.firstName}
          </motion.div>
          
          <motion.div 
            className="hero-name-line hero-name-last"
            initial={{ opacity: 0, y: 50, rotateX: 45 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.8, delay: 0.25, type: "spring", bounce: 0.3 }}
          >
            <span className="gradient-text">{PERSONAL_INFO.lastName}</span>
          </motion.div>
        </h1>

        {/* Role & tagline */}
        <div className="hero-meta">
          <span className="hero-role">{PERSONAL_INFO.title}</span>
          <span className="hero-divider-dot">•</span>
          <span className="hero-location">{PERSONAL_INFO.location.split(',')[0]}</span>
        </div>

        <p className="hero-description">
          {PERSONAL_INFO.heroSubtitle}
        </p>

        <div className="hero-actions">
          <Magnetic strength={0.2}>
            <a href="#projects" className="btn-primary">
              View Projects
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
            </a>
          </Magnetic>
          <Magnetic strength={0.4}>
            <a href="#contact" className="btn-outline">
              Get in Touch
            </a>
          </Magnetic>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="hero-scroll-indicator">
        <span className="scroll-text">Scroll</span>
        <div className="scroll-line">
          <div className="scroll-line-fill" />
        </div>
      </div>
    </section>
  );
}
