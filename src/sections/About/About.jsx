import { PERSONAL_INFO } from '../../data/personalInfo.js';
import FadeUp from '../../components/FadeUp/FadeUp.jsx';
import TiltCard from '../../components/TiltCard/TiltCard.jsx';
import './About.css';

export default function About() {
  return (
    <section className="about" id="about">
      <FadeUp>
        <span className="section-eyebrow">About</span>
        <h2 className="section-title">Who I Am</h2>
      </FadeUp>

      <div className="about-bento">
        {/* Large bio card */}
        <FadeUp delay={0.1}>
          <TiltCard className="bento-card bento-bio">
            <p className="about-bio">{PERSONAL_INFO.bio}</p>
            <p className="about-bio">{PERSONAL_INFO.bioExtended}</p>
            <div className="about-status-badge">
              <span className="status-pulse" />
              Open for Jobs & Internships
            </div>
          </TiltCard>
        </FadeUp>

        {/* Info card */}
        <FadeUp delay={0.2}>
          <TiltCard className="bento-card bento-info">
            <div className="bento-info-row">
              <span className="bento-label">Location</span>
              <span className="bento-value">{PERSONAL_INFO.location}</span>
            </div>
            <div className="bento-info-row">
              <span className="bento-label">Education</span>
              <span className="bento-value">{PERSONAL_INFO.degree}</span>
            </div>
            <div className="bento-info-row">
              <span className="bento-label">CGPA</span>
              <span className="bento-value">{PERSONAL_INFO.cgpa}</span>
            </div>
            <div className="bento-info-row">
              <span className="bento-label">Building</span>
              <span className="bento-value bento-building">
                <span className="building-dot" />
                {PERSONAL_INFO.currentlyBuilding}
              </span>
            </div>
          </TiltCard>
        </FadeUp>

        {/* Highlights card */}
        <FadeUp delay={0.3}>
          <TiltCard className="bento-card bento-highlights">
            <h3 className="bento-card-title">Highlights</h3>
            <ul className="bento-highlight-list">
              {PERSONAL_INFO.highlights.map((h, i) => (
                <li key={i} className="bento-highlight-item">
                  <span className="highlight-arrow">→</span>
                  {h}
                </li>
              ))}
            </ul>
          </TiltCard>
        </FadeUp>

        {/* Connect card */}
        <FadeUp delay={0.4}>
          <TiltCard className="bento-card bento-connect">
            <h3 className="bento-card-title">Connect</h3>
            <div className="bento-social-grid">
              <a href={PERSONAL_INFO.github} target="_blank" rel="noopener noreferrer" className="bento-social-item">
                <span>GitHub</span><span className="social-arrow">↗</span>
              </a>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="bento-social-item">
                <span>LinkedIn</span><span className="social-arrow">↗</span>
              </a>
              <a href={PERSONAL_INFO.leetcode} target="_blank" rel="noopener noreferrer" className="bento-social-item">
                <span>LeetCode</span><span className="social-arrow">↗</span>
              </a>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="bento-social-item">
                <span>Email</span><span className="social-arrow">↗</span>
              </a>
            </div>
          </TiltCard>
        </FadeUp>
      </div>
    </section>
  );
}
