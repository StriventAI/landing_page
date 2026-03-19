import React, { useEffect, useRef, useState } from 'react';

export default function AnimatedBar({ value, color = '#FF7A00', label, unit = '' }) {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setWidth(value); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} style={{ marginBottom: '16px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '6px' }}>
        <span style={{ fontSize: '0.875rem', color: '#A3AAB4', fontWeight: 500 }}>{label}</span>
        <span style={{ fontSize: '0.875rem', color: color, fontWeight: 700 }}>{value}{unit}</span>
      </div>
      <div style={{
        height: '6px', background: '#2E3440', borderRadius: '3px', overflow: 'hidden',
      }}>
        <div style={{
          height: '100%',
          width: `${width}%`,
          background: `linear-gradient(90deg, ${color}, #FF9A2A)`,
          borderRadius: '3px',
          transition: 'width 1.2s cubic-bezier(0.4,0,0.2,1)',
          boxShadow: `0 0 8px ${color}60`,
        }} />
      </div>
    </div>
  );
}
