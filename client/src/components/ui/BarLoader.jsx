import React from 'react';
import './Loader.css';

/**
 * BarLoader — three animated bars with staggered scale animation.
 * Props:
 *   size   — 'sm' | 'md' | 'lg'  (default 'md')
 *   color  — CSS color string     (default 'rgba(255,255,255,0.8)')
 */
const BarLoader = ({ size = 'md', color = 'rgba(255,255,255,0.8)' }) => {
  const sizeClass = `bar-loader--${size}`;
  return (
    <div className={`bar-loader ${sizeClass}`} role="status" aria-label="Loading">
      <span className="bar" style={{ '--bar-color': color }} />
      <span className="bar" style={{ '--bar-color': color }} />
      <span className="bar" style={{ '--bar-color': color }} />
    </div>
  );
};

export default BarLoader;
