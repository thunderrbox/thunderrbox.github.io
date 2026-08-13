import { motion } from 'framer-motion';
import { PERSONAL_INFO } from '../../data/personalInfo.js';
import Magnetic from '../../components/Magnetic/Magnetic.jsx';
import Typewriter from '../../components/Typewriter/Typewriter.jsx';
import TiltCard from '../../components/TiltCard/TiltCard.jsx';
import './Hero.css';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero-container">
        <div className="hero-content">
          {/* Availability pill */}
          <div className="hero-pill">
            <span className="hero-status-dot" />
            Available for Engineering Roles & Internships
          </div>

          {/* Giant name: Line 1 = ABHIJEET SINGH, Line 2 = RANA */}
          <h1 className="hero-name">
            <motion.div 
              className="hero-name-line hero-name-first"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1, type: "spring", bounce: 0.3 }}
            >
              {PERSONAL_INFO.firstName}
            </motion.div>
            
            <motion.div 
              className="hero-name-line hero-name-last"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, type: "spring", bounce: 0.3 }}
            >
              <span className="gradient-text">{PERSONAL_INFO.lastName}</span>
            </motion.div>
          </h1>

          {/* Role & Meta */}
          <div className="hero-meta">
            <span className="hero-role">{PERSONAL_INFO.title}</span>
            <span className="hero-divider-dot">•</span>
            <span className="hero-location">{PERSONAL_INFO.college.split(',')[0]} (2027)</span>
          </div>

          <Typewriter 
            text={PERSONAL_INFO.heroSubtitle} 
            className="hero-description"
            delay={800}
            speed={30}
          />

          <div className="hero-actions">
            <Magnetic strength={0.2}>
              <a href="#projects" className="btn-primary">
                View Projects
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7"/><path d="M7 7h10v10"/></svg>
              </a>
            </Magnetic>
            <Magnetic strength={0.3}>
              <a href={PERSONAL_INFO.resumePdf} className="btn-outline" download="Abhijeet_Singh_Rana_Resume.pdf">
                Download Resume ↓
              </a>
            </Magnetic>
            <Magnetic strength={0.4}>
              <a href="#contact" className="btn-ghost">
                Contact Me
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Right side framed avatar & code visuals — no overlapping or clipping */}
        <div className="hero-visuals">
          <div className="hero-avatar-frame">
            <div className="hero-avatar-glow" />
            <img src="/hero-avatar.png" alt="Abhijeet Singh Rana" className="hero-avatar-img" />
            
            {/* Embedded Floating Code Card */}
            <TiltCard className="hero-code-card" options={{ max: 10, scale: 1.02 }}>
              <div className="code-header">
                <div className="code-dots">
                  <span className="code-dot dot-r" />
                  <span className="code-dot dot-y" />
                  <span className="code-dot dot-g" />
                </div>
                <span className="code-title">engineer.ts</span>
              </div>
              <pre className="code-body">
                <code>{
<><span className="token-keyword">const</span> <span className="token-variable">abhijeet</span> = {'{\n'}
  name: <span className="token-string">'ABHIJEET SINGH RANA'</span>,{'\n'}
  role: <span className="token-string">'Full-Stack & Backend SDE'</span>,{'\n'}
  liveApps: [<span className="token-string">'Dispatchly'</span>, <span className="token-string">'AeroPulse'</span>],{'\n'}
  dsaSolved: <span className="token-number">500</span>{'\n'}
{'}'};</>
                }</code>
              </pre>
            </TiltCard>
          </div>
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
