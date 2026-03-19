import React, { useState } from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  className?: string;
  hover?: boolean;
  glow?: boolean;
  padding?: string | number;
  onClick?: () => void;
  delay?: string;
}

export default function GlassCard({
  children,
  style = {},
  className = '',
  hover = true,
  glow = false,
  padding = '24px',
  onClick,
  delay = '0s',
}: GlassCardProps) {
  const [hovered, setHovered] = useState(false);

  const drawCorner = (top?: number, right?: number, bottom?: number, left?: number): React.CSSProperties => ({
    position: 'absolute',
    top, right, bottom, left,
    width: 16, height: 16,
    borderTop: top !== undefined ? '2px solid #FF9A2A' : 'none',
    borderRight: right !== undefined ? '2px solid #FF9A2A' : 'none',
    borderBottom: bottom !== undefined ? '2px solid #FF9A2A' : 'none',
    borderLeft: left !== undefined ? '2px solid #FF9A2A' : 'none',
    pointerEvents: 'none',
    zIndex: 0,
  });

  return (
    <div
      className={className}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{
        position: 'relative',
        cursor: onClick ? 'pointer' : 'default',
        transition: 'transform 0.3s ease',
        transform: hovered && hover ? 'scale(1.02)' : 'scale(1)',
        filter: hovered && hover 
          ? 'drop-shadow(0px 8px 16px rgba(0,0,0,0.6)) drop-shadow(0 0 10px rgba(255,122,0,0.3))' 
          : glow ? 'drop-shadow(0 0 10px rgba(255,122,0,0.15))' : 'drop-shadow(0px 8px 16px rgba(0,0,0,0.5))',
        animationDelay: delay,
        borderRadius: '12px',
        ...style,
      }}
    >
      {/* Main background block */}
      <div style={{
         position: 'absolute', inset: 0,
         background: hovered && hover ? "rgba(255,122,0,0.12)" : "rgba(20,24,30,0.85)",
         borderRadius: 12, transition: 'all 0.3s ease', pointerEvents: 'none', zIndex: -1,
         border: `1px solid ${hovered && hover ? '#FF7A00' : 'rgba(255,122,0,0.5)'}`,
         boxShadow: hovered && hover ? 'inset 0 0 15px rgba(255,122,0,0.2)' : 'none'
      }} />

      {/* Inner border container */}
      <div style={{
         position: 'absolute', inset: 12,
         borderRadius: 6,
         border: '1px solid rgba(255,122,0,0.3)',
         pointerEvents: 'none', zIndex: -1
      }} />

      {/* 4 Corner brackets (attached relative to inner container)  */}
      <div style={drawCorner(12, undefined, undefined, 12)} />
      <div style={drawCorner(12, 12, undefined, undefined)} />
      <div style={drawCorner(undefined, undefined, 12, 12)} />
      <div style={drawCorner(undefined, 12, 12, undefined)} />

      {/* Middle horizontal edge accents */}
      <div style={{ position: 'absolute', top: 12, left: '50%', transform: 'translateX(-50%)', width: 30, height: 2, background: '#FF9A2A', zIndex: 0, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 12, left: '50%', transform: 'translateX(-50%)', width: 30, height: 2, background: '#FF9A2A', zIndex: 0, pointerEvents: 'none' }} />
      
      {/* Middle vertical edge accents */}
      <div style={{ position: 'absolute', left: 12, top: '50%', transform: 'translateY(-50%)', width: 2, height: 30, background: '#FF9A2A', zIndex: 0, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', width: 2, height: 30, background: '#FF9A2A', zIndex: 0, pointerEvents: 'none' }} />

      <div style={{ position: 'relative', zIndex: 1, padding, height: '100%', boxSizing: 'border-box' }}>
        {children}
      </div>
    </div>
  );
}

