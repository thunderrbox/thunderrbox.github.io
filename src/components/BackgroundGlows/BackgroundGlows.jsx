import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import FloatingSymbols from './FloatingSymbols.jsx';
import './BackgroundGlows.css';

export default function BackgroundGlows() {
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [ripples, setRipples] = useState([]);

  const springConfig = { damping: 40, stiffness: 100, mass: 1.5 };
  const glowX = useSpring(mouseX, springConfig);
  const glowY = useSpring(mouseY, springConfig);

  useEffect(() => {
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) return;

    const handleMouseMove = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
    };

    const handleGlobalClick = (e) => {
      // Check if click was on or inside an interactive element
      const interactiveNode = e.target.closest('a, button, .project-card, .bento-card, .nav-desktop-link');
      if (interactiveNode) {
        const id = Date.now();
        setRipples(prev => [...prev, { id, x: e.clientX, y: e.clientY }]);
        
        // Remove ripple after animation completes
        setTimeout(() => {
          setRipples(prev => prev.filter(r => r.id !== id));
        }, 1500);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('click', handleGlobalClick);
    
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('click', handleGlobalClick);
    };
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

      {/* Endlessly Floating Developer Symbols */}
      <FloatingSymbols />

      {/* Explosive Click Ripples in the Background */}
      {ripples.map(ripple => (
        <motion.div
          key={ripple.id}
          className="background-click-burst"
          initial={{ scale: 0.5, opacity: 0.8 }}
          animate={{ scale: 15, opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
          style={{
            position: 'fixed',
            top: ripple.y - 100,
            left: ripple.x - 100,
            width: 200,
            height: 200,
            borderRadius: '50%',
            background: 'radial-gradient(circle, var(--accent-primary) 0%, transparent 70%)',
            pointerEvents: 'none',
            zIndex: -1,
            mixBlendMode: 'screen',
            filter: 'blur(30px)'
          }}
        />
      ))}
    </div>
  );
}
