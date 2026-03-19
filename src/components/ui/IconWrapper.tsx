import React from 'react';
import * as Icons from 'lucide-react';

export default function IconWrapper({
  name,
  size = 22,
  boxSize = 48,
  color = '#FF7A00',
  style = {},
}) {
  const IconComponent = Icons[name];
  if (!IconComponent) return null;

  return (
    <div style={{
      width: boxSize,
      height: boxSize,
      borderRadius: '12px',
      background: `rgba(255,122,0,0.08)`,
      border: `1px solid rgba(255,122,0,0.2)`,
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
      color,
      ...style,
    }}>
      <IconComponent size={size} />
    </div>
  );
}
