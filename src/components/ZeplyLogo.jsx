import React from 'react';

export default function ZeplyLogo({ height = 28, className = '', style = {}, iconOnly = false, light = false }) {
  if (iconOnly) {
    return (
      <img
        src="/zeply-icon.png"
        alt="Zeply"
        width={height}
        height={height}
        className={className}
        style={{
          display: 'inline-block',
          objectFit: 'contain',
          verticalAlign: 'middle',
          ...style,
        }}
      />
    );
  }

  return (
    <img
      src="/zeply-logo.png"
      alt="Zeply"
      height={height}
      className={className}
      style={{
        height: typeof height === 'number' ? `${height}px` : height,
        width: 'auto',
        display: 'inline-block',
        objectFit: 'contain',
        verticalAlign: 'middle',
        filter: light ? 'brightness(0) invert(1)' : 'none',
        ...style,
      }}
    />
  );
}
