import React from 'react';
import SectionLabel from './SectionLabel';

interface SectionHeadingProps {
  label?: string;
  title: React.ReactNode;
  subtitle?: string;
  align?: 'left' | 'center' | 'right';
  maxWidth?: string;
  style?: React.CSSProperties;
  marginBottom?: number | string;
}

export default function SectionHeading({
  label,
  title,
  subtitle,
  align = 'center',
  maxWidth = '640px',
  style = {},
  marginBottom,
}: SectionHeadingProps) {
  const mb = typeof marginBottom === 'number' ? `${marginBottom}px` : (marginBottom || '56px');
  
  const wrapStyle: React.CSSProperties = {
    display: 'flex',
    flexDirection: 'column',
    alignItems: align === 'center' ? 'center' : (align === 'right' ? 'flex-end' : 'flex-start'),
    textAlign: align as any,
    gap: '16px',
    maxWidth,
    margin: align === 'center' ? `0 auto ${mb}` : (align === 'right' ? `0 0 ${mb} auto` : `0 0 ${mb}`),
    ...style,
  };

  return (
    <div style={wrapStyle}>
      {label && <SectionLabel>{label}</SectionLabel>}
      <h2 style={{
        fontFamily: "'Sora', sans-serif",
        fontSize: 'clamp(2.5rem, 4.5vw, 3.5rem)',
        fontWeight: 800,
        color: '#ffffff',
        lineHeight: 1.1,
        letterSpacing: '-0.03em',
        margin: 0,
        textAlign: align as any,
        width: '100%',
      }}>
        {title}
      </h2>
      {subtitle && (
        <p style={{
          color: '#A3AAB4',
          fontSize: '1.05rem',
          lineHeight: 1.7,
          fontWeight: 400,
          textAlign: align as any,
          width: '100%',
        }}>
          {subtitle}
        </p>
      )}
    </div>
  );
}
