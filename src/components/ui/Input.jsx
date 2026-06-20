import React from 'react';

export function Input({ label, error, className = '', ...props }) {
  return (
    <div className={`flex flex-col gap-1.5 ${className}`}>
      {label && <label className="text-sm font-medium text-foreground/80 ml-1">{label}</label>}
      <input
        className={`bg-surface border ${error ? 'border-red-500/50' : 'border-border'} rounded-lg px-4 py-3 text-foreground placeholder:text-foreground/40 focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-all`}
        {...props}
      />
      {error && <span className="text-xs text-red-400 ml-1 mt-0.5">{error}</span>}
    </div>
  );
}
