import React from 'react';

const VARIANTS = {
  primary: {
    background: 'linear-gradient(135deg, #FF7A00, #E66000)',
    color: '#fff',
    border: 'none',
    boxShadow: '0 4px 15px rgba(255,122,0,0.3)',
  },
  outline: {
    background: 'transparent',
    color: '#FF7A00',
    border: '1px solid rgba(255,122,0,0.5)',
    boxShadow: 'none',
  },
  ghost: {
    background: 'rgba(255,122,0,0.06)',
    color: '#FF9A2A',
    border: '1px solid rgba(255,255,255,0.05)',
    boxShadow: 'none',
  },
};

const SIZES = {
  sm: { padding: '8px 20px', fontSize: '0.85rem', borderRadius: '10px' },
  md: { padding: '12px 32px', fontSize: '0.95rem', borderRadius: '12px' },
  lg: { padding: '16px 44px', fontSize: '1.05rem', borderRadius: '14px' },
};

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  href?: string;
  fullWidth?: boolean;
  target?: string;
  rel?: string;
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  onClick,
  href,
  style = {},
  className = '',
  disabled = false,
  fullWidth = false,
  ...props
}: ButtonProps) {
  const v = (VARIANTS as any)[variant] || VARIANTS.primary;
  const s = (SIZES as any)[size] || SIZES.md;

  const baseStyle: React.CSSProperties = {
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '10px',
    fontFamily: "'Inter', sans-serif",
    fontWeight: 600,
    cursor: disabled ? 'not-allowed' : 'pointer',
    opacity: disabled ? 0.5 : 1,
    transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
    letterSpacing: '0.02em',
    whiteSpace: 'nowrap',
    width: fullWidth ? '100%' : 'auto',
    textDecoration: 'none',
    ...v,
    ...s,
    ...style,
  };

  const [hovered, setHovered] = React.useState(false);

  const dynamicStyle = {
    ...baseStyle,
    transform: hovered && !disabled ? 'translateY(-2px)' : 'translateY(0)',
    boxShadow: hovered && !disabled && variant === 'primary' 
      ? '0 10px 30px rgba(255,122,0,0.5), 0 0 15px rgba(255,122,0,0.2)' 
      : v.boxShadow,
    background: hovered && !disabled && variant === 'outline' 
      ? 'rgba(255,122,0,0.1)' 
      : hovered && !disabled && variant === 'ghost' 
      ? 'rgba(255,122,0,0.12)' 
      : v.background,
    borderColor: hovered && !disabled && (variant === 'outline' || variant === 'ghost')
      ? '#FF7A00'
      : v.border === 'none' ? 'none' : v.border,
  };

  const handlers = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
  };

  if (href) {
    return (
      <a 
        href={href} 
        style={dynamicStyle} 
        className={className} 
        {...handlers} 
        {...(props as any)}
      >
        {children}
      </a>
    );
  }

  return (
    <button 
      style={dynamicStyle} 
      onClick={onClick} 
      disabled={disabled} 
      className={className} 
      {...handlers} 
      {...props}
    >
      {children}
    </button>
  );
}

