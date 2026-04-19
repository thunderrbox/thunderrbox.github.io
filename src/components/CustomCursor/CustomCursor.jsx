import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import './CustomCursor.css';

export default function CustomCursor() {
  const [clicked, setClicked] = useState(false);
  const [linkHovered, setLinkHovered] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  const cursorX = useMotionValue(-100);
  const cursorY = useMotionValue(-100);
  
  // Smooth spring physics for lag effect
  const springConfig = { damping: 25, stiffness: 300, mass: 0.5 };
  const cursorXSpring = useSpring(cursorX, springConfig);
  const cursorYSpring = useSpring(cursorY, springConfig);

  // Faster spring for the dot
  const dotXSpring = useSpring(cursorX, { stiffness: 1000, damping: 50 });
  const dotYSpring = useSpring(cursorY, { stiffness: 1000, damping: 50 });

  useEffect(() => {
    // Check if touch device
    if ('ontouchstart' in window || navigator.maxTouchPoints > 0) {
      setIsMobile(true);
      return;
    }

    const moveCursor = (e) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
    };

    const handleMouseLeave = () => setHidden(true);
    const handleMouseEnter = () => setHidden(false);
    const handleMouseDown = () => setClicked(true);
    const handleMouseUp = () => setClicked(false);

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseenter', handleMouseEnter);
    window.addEventListener('mouseleave', handleMouseLeave);
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);

    const checkHoverLinks = () => {
      const interactiveElements = document.querySelectorAll(
        'a, button, input, textarea, select, .interactive, .glass'
      );
      
      const onHover = () => setLinkHovered(true);
      const onLeave = () => setLinkHovered(false);

      interactiveElements.forEach((el) => {
        el.addEventListener('mouseenter', onHover);
        el.addEventListener('mouseleave', onLeave);
      });

      return () => {
        interactiveElements.forEach((el) => {
          el.removeEventListener('mouseenter', onHover);
          el.removeEventListener('mouseleave', onLeave);
        });
      };
    };

    let cleanupLinks = checkHoverLinks();

    // Rebind on dom mutations
    const observer = new MutationObserver(() => {
      cleanupLinks();
      cleanupLinks = checkHoverLinks();
    });
    observer.observe(document.body, { childList: true, subtree: true });

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseenter', handleMouseEnter);
      window.removeEventListener('mouseleave', handleMouseLeave);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      cleanupLinks();
      observer.disconnect();
    };
  }, [cursorX, cursorY]);

  if (isMobile) return null;

  return (
    <>
      <motion.div
        className="cursor-dot"
        style={{
          x: dotXSpring,
          y: dotYSpring,
          opacity: hidden ? 0 : 1
        }}
      />
      <motion.div
        className={`custom-cursor ${linkHovered ? 'hovered' : ''} ${clicked ? 'clicked' : ''}`}
        style={{
          x: cursorXSpring,
          y: cursorYSpring,
          opacity: hidden ? 0 : 1
        }}
      />
    </>
  );
}
