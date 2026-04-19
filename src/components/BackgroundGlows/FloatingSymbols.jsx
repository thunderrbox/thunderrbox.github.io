import { useEffect, useState } from 'react';

const SYMBOLS = ['</>', '{ }', '[ ]', '()', '=>', '||', '&&', '!=', '===', '01'];

export default function FloatingSymbols() {
  const [symbols, setSymbols] = useState([]);

  useEffect(() => {
    // Generate static random positions and delays so they drift endlessly
    const newSymbols = Array.from({ length: 15 }).map((_, i) => ({
      id: i,
      text: SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)],
      left: `${Math.random() * 100}vw`,
      animationDuration: `${Math.random() * 20 + 20}s`, // 20-40s
      animationDelay: `-${Math.random() * 20}s`, // Start staggered
      fontSize: `${Math.random() * 14 + 10}px`,
      opacity: Math.random() * 0.15 + 0.05
    }));
    setSymbols(newSymbols);
  }, []);

  return (
    <div className="floating-symbols-container">
      {symbols.map(sym => (
        <div
          key={sym.id}
          className="dev-symbol"
          style={{
            left: sym.left,
            animationDuration: sym.animationDuration,
            animationDelay: sym.animationDelay,
            fontSize: sym.fontSize,
            '--start-opacity': sym.opacity
          }}
        >
          {sym.text}
        </div>
      ))}
    </div>
  );
}
