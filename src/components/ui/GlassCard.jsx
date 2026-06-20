import React from 'react';

export function GlassCard({ children, className = '', hoverEffect = true }) {
  return (
    <div className={`glass-panel p-6 sm:p-8 ${hoverEffect ? 'transition-all duration-500 hover:bg-surface-hover hover:-translate-y-1 hover:shadow-2xl' : ''} ${className}`}>
      {children}
    </div>
  );
}
