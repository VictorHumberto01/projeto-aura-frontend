"use client";

import React, { useState, useEffect } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { apiFetch } from '@/lib/api';

export default function ExplorePage() {
  const [city, setCity] = useState('');
  const [inputCity, setInputCity] = useState('');
  const [salons, setSalons] = useState([]);
  const [loading, setLoading] = useState(false);
  const [lastSalon, setLastSalon] = useState(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    const savedCity = localStorage.getItem('user_city');
    const savedSalon = localStorage.getItem('last_salon');
    
    if (savedSalon) {
      try { setLastSalon(JSON.parse(savedSalon)); } catch(e) {}
    }
    
    if (savedCity) {
      setCity(savedCity);
      fetchSalons(savedCity);
    }
  }, []);

  const fetchSalons = async (targetCity) => {
    setLoading(true);
    try {
      const res = await apiFetch(`/profiles/public-salons/?city=${targetCity}`);
      if (res.ok) setSalons(await res.json());
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!inputCity) return;
    localStorage.setItem('user_city', inputCity);
    setCity(inputCity);
    fetchSalons(inputCity);
  };

  const handleChangeCity = () => {
    setCity('');
    setInputCity('');
    setSalons([]);
  };

  const handleVisitSalon = (salon) => {
    localStorage.setItem('last_salon', JSON.stringify(salon));
    window.location.href = `/book/${salon.tenant}`;
  };

  // Avoid hydration mismatch
  if (!mounted) return <div className="animate-pulse p-10 text-center text-primary">Carregando Aura...</div>;

  return (
    <div className="animate-fade-in max-w-6xl mx-auto">
      
      {!city ? (
        <div className="flex flex-col items-center justify-center min-h-[60vh] text-center animate-slide-up">
          <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mb-6">
            <span className="text-4xl">📍</span>
          </div>
          <h1 className="text-5xl font-black mb-4 tracking-tight">Onde você está?</h1>
          <p className="text-foreground/60 text-xl mb-10 max-w-lg">
            Descubra os melhores salões de beleza e agende seus horários em poucos segundos.
          </p>

          <form onSubmit={handleSearch} className="w-full max-w-lg flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <Input 
                placeholder="Digite sua cidade (ex: São Paulo)" 
                value={inputCity} 
                onChange={e => setInputCity(e.target.value)}
              />
            </div>
            <Button type="submit" variant="primary" disabled={loading} className="py-3 px-8 text-lg shadow-lg shadow-primary/20 hover:shadow-primary/40 transition-all">
              {loading ? 'Buscando...' : 'Descobrir'}
            </Button>
          </form>
        </div>
      ) : (
        <div className="animate-fade-in">
          
          <div className="flex flex-col md:flex-row justify-between items-center mb-10 bg-surface/50 p-6 rounded-2xl border border-border backdrop-blur-sm">
            <div>
              <h1 className="text-3xl font-bold tracking-tight">Salões em <span className="text-primary">{city}</span></h1>
              <p className="text-foreground/60">Encontramos os melhores espaços perto de você.</p>
            </div>
            <button onClick={handleChangeCity} className="mt-4 md:mt-0 px-4 py-2 text-sm font-medium text-foreground/70 bg-background rounded-lg border border-border hover:text-primary transition-colors">
              Alterar Cidade
            </button>
          </div>

          {lastSalon && (
            <div className="mb-12 animate-slide-up">
              <h2 className="text-sm font-bold text-primary uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                Agendar Novamente
              </h2>
              <GlassCard className="relative overflow-hidden group cursor-pointer hover:-translate-y-1 hover:shadow-2xl hover:shadow-primary/20 transition-all duration-300 border-primary/20" onClick={() => handleVisitSalon(lastSalon)}>
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-bl-full -z-10 transition-transform group-hover:scale-110" />
                <div className="flex flex-col md:flex-row gap-6 items-center">
                  <div className="w-20 h-20 bg-gradient-to-br from-primary/30 to-secondary/30 rounded-2xl flex items-center justify-center font-black text-2xl text-primary shadow-inner">
                    {lastSalon.display_name.charAt(0)}
                  </div>
                  <div className="flex-1 text-center md:text-left">
                    <h3 className="text-2xl font-bold mb-1">{lastSalon.display_name}</h3>
                    <p className="text-foreground/60">📍 {lastSalon.city}</p>
                  </div>
                  <Button variant="primary" className="shadow-lg">Ver Horários</Button>
                </div>
              </GlassCard>
            </div>
          )}

          <h2 className="text-xl font-bold mb-6">Todos os Salões ({salons.length})</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {salons.map(salon => (
              <GlassCard key={salon.tenant} className="flex flex-col h-full group hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 transition-all duration-300">
                <div className="h-32 bg-gradient-to-br from-surface to-primary/5 -mx-6 -mt-6 mb-6 rounded-t-xl relative overflow-hidden">
                   <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 transition-opacity" />
                </div>
                
                <h3 className="text-xl font-bold mb-1 group-hover:text-primary transition-colors">{salon.display_name}</h3>
                <p className="text-foreground/60 text-sm mb-6">📍 {salon.city}</p>
                
                <div className="mt-auto pt-4 border-t border-border/50">
                  <Button variant="outline" className="w-full group-hover:bg-primary/5 group-hover:border-primary/30 transition-colors" onClick={() => handleVisitSalon(salon)}>
                    Acessar Salão
                  </Button>
                </div>
              </GlassCard>
            ))}
            {salons.length === 0 && !loading && (
              <div className="col-span-full text-center text-foreground/50 py-16 bg-surface/30 rounded-2xl border border-dashed border-border">
                <span className="text-4xl block mb-4">🏜️</span>
                <p>Nenhum salão encontrado em "{city}".</p>
                <button onClick={handleChangeCity} className="mt-4 text-primary font-medium hover:underline">Tentar outra cidade</button>
              </div>
            )}
          </div>

        </div>
      )}
    </div>
  );
}
