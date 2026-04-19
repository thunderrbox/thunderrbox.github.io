import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function BackgroundGlows() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth, floaty physics for the cursor-tracking background glow
  const springConfig = { damping: 40, stiffness: 100, mass: 1.5 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    // Disable on mobile/touch interfaces where mouse hover isn't natural
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="background-glow-container">
      {/* Floating mouse-tracking blob */}
      {typeof window !== 'undefined' && !('ontouchstart' in window) && (
        <motion.div 
          className="ambient-glow-mouse"
          style={{
            x: glowX,
            y: glowY,
            position: 'fixed',
            top: -300, // half of 600px width/height to center text
            left: -300,
          }}
        />
      )}

      {/* Auto-animated background large blobs */}
      <div className="ambient-glow-left" />
      <div className="ambient-glow-right" />
    </div>
  );
}
