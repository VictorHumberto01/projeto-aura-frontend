"use client";

import React, { useState, useEffect } from 'react';
import { getUser } from '@/lib/api';

export default function ProfessionalLayout({ children }) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [user, setUser] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setUser(getUser());
    setMounted(true);
  }, []);

  const handleLogout = () => {
    localStorage.clear();
    window.location.href = '/login';
  };

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row">
      {/* Mobile Top Nav */}
      <div className="md:hidden flex justify-between items-center p-4 bg-surface/80 backdrop-blur-md border-b border-border sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold">A</div>
          <span className="font-bold text-lg">Aura Staff</span>
        </div>
        <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-primary">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}></path></svg>
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`${isMenuOpen ? 'block' : 'hidden'} md:block w-full md:w-64 glass-panel border-l-0 border-t-0 border-b-0 rounded-none shrink-0 flex flex-col fixed md:relative z-40 h-[calc(100vh-64px)] md:h-screen top-[64px] md:top-0`}>
        <div className="hidden md:flex p-6 items-center gap-2 border-b border-border">
          <div className="w-3 h-3 rounded-full bg-primary animate-pulse" />
          <h2 className="text-xl font-bold tracking-tight">Aura Profissional</h2>
        </div>
        
        <nav className="flex-1 p-4 flex flex-col gap-2 overflow-y-auto">
          <a href="/professional" className="px-4 py-3 rounded-lg hover:bg-primary/10 hover:text-primary text-foreground/80 font-medium transition-colors">Minha Agenda</a>
        </nav>
        
        <div className="p-4 border-t border-border flex flex-col gap-2">
          <div className="flex items-center gap-3 px-4 py-2">
            <div className="w-8 h-8 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold uppercase">
              {user?.first_name?.charAt(0) || 'P'}
            </div>
            <div className="flex flex-col text-sm truncate">
              <span className="font-medium truncate">{user?.first_name} {user?.last_name}</span>
              <span className="text-foreground/50 text-xs truncate">Profissional</span>
            </div>
          </div>
          <button onClick={handleLogout} className="px-4 py-2 text-sm text-red-500 hover:bg-red-500/10 rounded-lg text-left transition-colors font-medium">
            Sair da conta
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto w-full">
        {children}
      </main>
    </div>
  );
}
