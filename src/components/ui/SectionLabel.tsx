import React from 'react';

export default function SectionLabel({ children, style = {} }) {
  return (
    <span style={{
      display: 'inline-flex',
      alignItems: 'center',
      gap: '8px',
      background: 'rgba(255,122,0,0.1)',
      border: '1px solid rgba(255,122,0,0.25)',
      borderRadius: '100px',
      padding: '6px 16px',
      fontSize: '0.78rem',
      fontWeight: 600,
      color: '#FF9A2A',
      letterSpacing: '0.08em',
      textTransform: 'uppercase',
      fontFamily: "'Sora', sans-serif",
      ...style,
    }}>
      <span style={{
        width: 6, height: 6,
        borderRadius: '50%',
        background: '#FF7A00',
        boxShadow: '0 0 8px #FF7A00',
        flexShrink: 0,
      }} />
      {children}
    </span>
  );
}
