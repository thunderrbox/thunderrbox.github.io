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
                Contact
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Right side interactive visuals */}
        <div className="hero-visuals">
           <motion.div 
             className="hero-avatar-wrapper"
             animate={{ y: [0, -15, 0] }}
             transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
           >
             <img src="/hero-avatar.png" alt="Developer Avatar" className="hero-avatar" />
             
             {/* Interactive Code Floating Card */}
             <TiltCard className="hero-code-card" options={{ max: 15, scale: 1.05 }}>
               <div className="code-header">
                 <div className="code-dots">
                   <span className="code-dot dot-r"></span>
                   <span className="code-dot dot-y"></span>
                   <span className="code-dot dot-g"></span>
                 </div>
                 <span className="code-title">developer.js</span>
               </div>
               <pre className="code-body">
                 <code>{
<><span className="token-keyword">const</span> <span className="token-variable">abhijeet</span> = {'{\n'}
  role: <span className="token-string">'Backend Engineer'</span>,{'\n'}
  stack: [<span className="token-string">'Node.js'</span>, <span className="token-string">'React'</span>],{'\n'}
  status: <span className="token-string">'Building APIs'</span>{'\n'}
{'}'};</>
                 }</code>
               </pre>
             </TiltCard>
           </motion.div>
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
