"use client";

import React, { useState } from 'react';

export default function ClientLayout({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <header className="border-b border-border bg-surface/80 backdrop-blur-md p-4 flex flex-col md:flex-row md:justify-between md:items-center sticky top-0 z-50">
        <div className="flex justify-between items-center w-full md:w-auto">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center font-bold text-primary-foreground">A</div>
            <span className="font-bold text-xl tracking-tight">Aura</span>
          </div>
          <button className="md:hidden p-2 text-primary" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path></svg>
          </button>
        </div>
        <nav className={`${isMenuOpen ? 'flex' : 'hidden'} md:flex flex-col md:flex-row gap-4 text-sm font-medium mt-4 md:mt-0`}>
          <a href="/explore" className="text-foreground/80 hover:text-primary transition-colors py-2 md:py-0">Explorar Salões</a>
          <a href="/my-appointments" className="text-foreground/80 hover:text-primary transition-colors py-2 md:py-0">Meus Agendamentos</a>
          <button onClick={handleLogout} className="text-red-500 hover:bg-red-500/10 transition-colors py-2 px-3 rounded-lg md:ml-4 text-left font-medium">Sair</button>
        </nav>
      </header>
      <main className="flex-1 p-6 md:p-10 max-w-5xl mx-auto w-full">
        {children}
      </main>
    </div>
  );
}
