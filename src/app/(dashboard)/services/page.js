"use client";

import React, { useEffect, useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { apiFetch } from '@/lib/api';

export default function ServicesPage() {
  const [services, setServices] = useState([]);
  const [professionals, setProfessionals] = useState([]);
  const [formData, setFormData] = useState({ name: '', description: '', duration_minutes: 30, default_price: 0, professionals: [] });
  const [loading, setLoading] = useState(false);

  const loadData = async () => {
    try {
      const [srvRes, profRes] = await Promise.all([
        apiFetch('/catalog/services/'),
        apiFetch('/profiles/professionals/')
      ]);
      
      if (srvRes.ok) setServices(await srvRes.json());
      if (profRes.ok) setProfessionals(await profRes.json());
    } catch (e) {
      console.error(e);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleCheckboxChange = (profId) => {
    setFormData(prev => {
      const isSelected = prev.professionals.includes(profId);
      if (isSelected) {
        return { ...prev, professionals: prev.professionals.filter(id => id !== profId) };
      } else {
        return { ...prev, professionals: [...prev.professionals, profId] };
      }
    });
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await apiFetch('/catalog/services/', {
        method: 'POST',
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        alert("Serviço cadastrado!");
        setFormData({ name: '', description: '', duration_minutes: 30, default_price: 0, professionals: [] });
        loadData();
      } else {
        alert("Erro ao cadastrar.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold mb-1">Meus Serviços</h1>
      <p className="text-foreground/60 mb-8">Gerencie os serviços oferecidos e quem pode realizá-los.</p>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard className="lg:col-span-1">
          <h2 className="text-xl font-bold mb-4">Novo Serviço</h2>
          <form onSubmit={handleCreate} className="flex flex-col gap-4">
            <Input label="Nome do Serviço" name="name" value={formData.name} onChange={handleChange} required />
            <Input label="Descrição" name="description" value={formData.description} onChange={handleChange} />
            <div className="grid grid-cols-2 gap-4">
              <Input label="Duração (min)" type="number" name="duration_minutes" value={formData.duration_minutes} onChange={handleChange} required />
              <Input label="Preço Base (R$)" type="number" step="0.01" name="default_price" value={formData.default_price} onChange={handleChange} required />
            </div>

            <div className="mt-2">
              <label className="block text-sm font-medium mb-3">Profissionais Habilitados</label>
              <div className="flex flex-col gap-2 max-h-40 overflow-y-auto pr-2">
                {professionals.length === 0 ? (
                  <span className="text-xs text-foreground/50">Nenhum profissional na equipe. Cadastre na aba Equipe.</span>
                ) : professionals.map(prof => (
                  <label key={prof.id} className="flex items-center gap-3 p-2 rounded-lg bg-surface hover:bg-surface-hover cursor-pointer border border-transparent transition-colors">
                    <input 
                      type="checkbox" 
                      className="w-4 h-4 text-primary rounded border-border focus:ring-primary focus:ring-2"
                      checked={formData.professionals.includes(prof.id)}
                      onChange={() => handleCheckboxChange(prof.id)}
                    />
                    <div className="w-6 h-6 rounded-full bg-primary/20 text-primary flex items-center justify-center text-xs font-bold uppercase">
                      {prof.user?.first_name?.charAt(0) || 'P'}
                    </div>
                    <span className="text-sm font-medium">{prof.user?.first_name} {prof.user?.last_name}</span>
                  </label>
                ))}
              </div>
            </div>

            <Button type="submit" variant="primary" disabled={loading} className="mt-4">
              Salvar Serviço
            </Button>
          </form>
        </GlassCard>

        <div className="lg:col-span-2 flex flex-col gap-4">
          {services.length === 0 ? (
            <GlassCard>Nenhum serviço cadastrado ainda.</GlassCard>
          ) : services.map(srv => (
            <GlassCard key={srv.id} className="flex flex-col md:flex-row justify-between items-start md:items-center p-5 gap-4">
              <div>
                <h4 className="font-bold text-lg text-primary">{srv.name}</h4>
                <p className="text-sm text-foreground/70">{srv.description || 'Sem descrição'}</p>
                <div className="flex gap-4 mt-2 text-xs font-medium text-foreground/50">
                  <span>⏱ {srv.duration_minutes} min</span>
                  <span>💰 R$ {parseFloat(srv.default_price).toFixed(2)}</span>
                </div>
              </div>
              
              <div className="flex flex-col items-start md:items-end">
                <span className="text-xs font-bold text-foreground/50 mb-1 uppercase tracking-wider">Equipe</span>
                <div className="flex -space-x-2">
                  {!srv.professionals || srv.professionals.length === 0 ? (
                     <span className="text-xs text-foreground/40 italic">Nenhum associado</span>
                  ) : srv.professionals.map((prof) => (
                    <div 
                      key={prof.id} 
                      title={`${prof.first_name} ${prof.last_name}`}
                      className="w-8 h-8 rounded-full border-2 border-background bg-primary/10 flex items-center justify-center font-bold text-primary text-xs uppercase shadow-sm"
                    >
                      {prof.first_name?.charAt(0)}
                    </div>
                  ))}
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
