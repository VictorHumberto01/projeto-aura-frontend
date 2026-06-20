import React from 'react';

export function Button({ children, variant = 'primary', className = '', ...props }) {
  const baseStyle = "inline-flex items-center justify-center rounded-full font-medium transition-all duration-300 transform active:scale-95 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background";
  
  const variants = {
    primary: "bg-primary text-primary-foreground hover:bg-primary-hover shadow-[0_0_15px_rgba(194,141,150,0.3)] hover:shadow-[0_0_25px_rgba(194,141,150,0.5)] focus:ring-ring px-6 py-3",
    outline: "border-2 border-primary text-primary hover:bg-primary/10 px-6 py-3",
    glass: "glass-button text-foreground px-6 py-3",
  };

  return (
    <button className={`${baseStyle} ${variants[variant]} ${className}`} {...props}>
      {children}
    </button>
  );
}
