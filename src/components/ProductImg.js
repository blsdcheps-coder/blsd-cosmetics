import { useState } from 'react';

export default function ProductImg({ src, altSrc, alt, grad, icon, className = '' }) {
  const [state, setState] = useState('primary');

  if (state === 'fallback' || (!src && !altSrc)) {
    return (
      <div className={`pimg-fallback ${className}`} style={{ background: grad }}>
        <span>{icon}</span>
      </div>
    );
  }

  const activeSrc = state === 'alt' ? altSrc : src;

  const handleError = () => {
    if (state === 'primary' && altSrc) setState('alt');
    else setState('fallback');
  };

  return (
    <img
      src={activeSrc}
      alt={alt}
      className={`pimg ${className}`}
      onError={handleError}
      loading="lazy"
      draggable={false}
    />
  );
}
