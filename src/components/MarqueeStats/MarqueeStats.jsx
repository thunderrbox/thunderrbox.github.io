import { PERSONAL_INFO } from '../../data/personalInfo.js';
import './MarqueeStats.css';

export default function MarqueeStats() {
  const items = PERSONAL_INFO.stats.map(s => `${s.value}${s.suffix} ${s.label}`);
  
  // Double the items for seamless infinite scroll
  const allItems = [...items, ...items, ...items, ...items];

  return (
    <div className="marquee-container">
      <div className="marquee-track">
        {[0, 1].map(setIdx => (
          <div className="marquee-content" key={setIdx}>
            {allItems.map((item, i) => (
              <span key={`${setIdx}-${i}`}>
                <span className="marquee-item">{item}</span>
                {i < allItems.length - 1 && <span className="marquee-dot" />}
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
