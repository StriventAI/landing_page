import React from 'react';

export default function AccentDivider({ width = '60px', style = {} }) {
  return (
    <div style={{
      width,
      height: '3px',
      background: 'linear-gradient(90deg, #FF7A00, transparent)',
      borderRadius: '2px',
      ...style,
    }} />
  );
}
