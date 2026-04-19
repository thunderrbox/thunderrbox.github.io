import { useRef, useState, useEffect } from 'react';
import { motion, useSpring } from 'framer-motion';

export default function Magnetic({ children, strength = 0.5, className = '' }) {
  const ref = useRef(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      setIsMobile(true);
    }
  }, []);

  const mouseMove = (e) => {
    if (isMobile) return;
    const { clientX, clientY } = e;
    const { height, width, left, top } = ref.current.getBoundingClientRect();
    const middleX = clientX - (left + width / 2);
    const middleY = clientY - (top + height / 2);
    setPosition({ x: middleX * strength, y: middleY * strength });
  };

  const mouseLeave = () => {
    if (isMobile) return;
    setPosition({ x: 0, y: 0 });
  };

  const xSpring = useSpring(position.x, { stiffness: 150, damping: 15, mass: 0.1 });
  const ySpring = useSpring(position.y, { stiffness: 150, damping: 15, mass: 0.1 });

  // Update springs immediately when position changes
  useEffect(() => {
    xSpring.set(position.x);
    ySpring.set(position.y);
  }, [position, xSpring, ySpring]);

  if (isMobile) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      ref={ref}
      onMouseMove={mouseMove}
      onMouseLeave={mouseLeave}
      animate={{ x: position.x, y: position.y }}
      transition={{ type: "spring", stiffness: 150, damping: 15, mass: 0.1 }}
      className={className}
      style={{ display: 'inline-block' }}
    >
      {children}
    </motion.div>
  );
}
