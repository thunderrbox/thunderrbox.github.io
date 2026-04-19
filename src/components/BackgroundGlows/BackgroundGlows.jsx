import { useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import './BackgroundGlows.css'; // We'll move the complex CSS here to keep index.css clean

export default function BackgroundGlows() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 40, stiffness: 100, mass: 1.5 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [mouseX, mouseY]);

  return (
    <div className="aurora-container">
      {/* 3D Perspective Infinity Grid */}
      <div className="aurora-grid" />

      {/* Complex Aurora Blobs */}
      <div className="aurora-layer aurora-layer-1" />
      <div className="aurora-layer aurora-layer-2" />
      <div className="aurora-layer aurora-layer-3" />

      {/* Mouse Tracking Interaction Blob */}
      {typeof window !== 'undefined' && !('ontouchstart' in window) && (
        <motion.div 
          className="ambient-glow-mouse"
          style={{
            x: glowX,
            y: glowY,
            position: 'fixed',
            top: -250, 
            left: -250,
          }}
        />
      )}
    </div>
  );
}
