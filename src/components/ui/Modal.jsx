import React from 'react';

export function Modal({ isOpen, onClose, title, children }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      
      {/* Modal Content */}
      <div className="relative glass-panel w-full max-w-lg p-6 shadow-2xl transform scale-100 animate-slide-up">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold">{title}</h2>
          <button 
            onClick={onClose}
            className="p-2 rounded-full hover:bg-surface-hover text-foreground/60 hover:text-foreground transition-colors"
          >
            ✕
          </button>
        </div>
        <div className="text-foreground/80">
          {children}
        </div>
      </div>
    </div>
  );
}
