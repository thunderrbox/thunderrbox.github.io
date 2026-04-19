import { useEffect, useRef } from 'react';
import VanillaTilt from 'vanilla-tilt';

export default function TiltCard({ children, className = '', options = {} }) {
  const tiltRef = useRef(null);

  useEffect(() => {
    // Only initialize tilt on devices that support hover (desktop)
    if (tiltRef.current && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      VanillaTilt.init(tiltRef.current, {
        max: 3,
        speed: 400,
        glare: true,
        "max-glare": 0.08,
        scale: 1.015,
        ...options
      });
    }

    return () => {
      if (tiltRef.current?.vanillaTilt) {
        tiltRef.current.vanillaTilt.destroy();
      }
    };
  }, [options]);

  return (
    <div ref={tiltRef} className={className}>
      {children}
    </div>
  );
}
