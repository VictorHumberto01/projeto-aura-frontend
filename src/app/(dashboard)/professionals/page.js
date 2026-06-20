"use client";

import React, { useEffect, useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { apiFetch } from '@/lib/api';

export default function ProfessionalsPage() {
  const [professionals, setProfessionals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    password: '',
    bio: ''
  });

  const fetchProfessionals = async () => {
    try {
      const res = await apiFetch('/profiles/professionals/');
      if (res.ok) setProfessionals(await res.json());
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfessionals();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleCreate = async (e) => {
    e.preventDefault();
    setError('');
    
    try {
      const res = await apiFetch('/profiles/professionals/register/', {
        method: 'POST',
        body: JSON.stringify(formData)
      });
      
      if (!res.ok) {
        const errData = await res.json();
        throw errData;
      }
      
      alert('Profissional adicionado com sucesso!');
      setFormData({ first_name: '', last_name: '', email: '', password: '', bio: '' });
      fetchProfessionals();
    } catch (err) {
      if (err && typeof err === 'object' && !(err instanceof Error)) {
        const messages = [];
        for (const [key, value] of Object.entries(err)) {
          if (Array.isArray(value)) messages.push(`${value[0]}`);
          else if (typeof value === 'string') messages.push(value);
        }
        setError(messages.join(' | ') || "Erro de validação.");
      } else {
        setError("Erro de rede ou servidor.");
      }
    }
  };

  return (
    <div className="animate-fade-in flex flex-col md:flex-row gap-6">
      <div className="flex-1">
        <h1 className="text-3xl font-bold mb-1">Equipe do Salão</h1>
        <p className="text-foreground/60 mb-8">Gerencie os profissionais que realizam atendimentos.</p>
        
        {loading ? <div>Carregando...</div> : (
          <div className="grid gap-4">
            {professionals.length === 0 ? (
              <GlassCard>Nenhum profissional cadastrado ainda.</GlassCard>
            ) : professionals.map(prof => (
              <GlassCard key={prof.id} className={`flex justify-between items-center ${!prof.user?.is_active ? 'opacity-60 grayscale' : ''}`}>
                <div className="flex gap-4 items-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-xl uppercase ${prof.user?.is_active ? 'bg-primary/20 text-primary' : 'bg-foreground/20 text-foreground/50'}`}>
                    {prof.user?.first_name?.charAt(0) || 'P'}
                  </div>
                  <div>
                    <h3 className="font-bold text-lg flex items-center gap-2">
                      {prof.user?.first_name} {prof.user?.last_name}
                      {!prof.user?.is_active && <span className="text-xs bg-red-500/20 text-red-500 px-2 py-0.5 rounded-full uppercase tracking-wider">Inativo</span>}
                    </h3>
                    <p className="text-foreground/60 text-sm">{prof.user?.email}</p>
                  </div>
                </div>
                
                <Button 
                  variant="outline" 
                  className={`text-xs px-3 py-1.5 ${prof.user?.is_active ? 'text-red-500 border-red-500/30 hover:bg-red-500/10' : 'text-green-500 border-green-500/30 hover:bg-green-500/10'}`}
                  onClick={async () => {
                    if (confirm(`Tem certeza que deseja ${prof.user?.is_active ? 'desativar' : 'ativar'} o acesso deste profissional?`)) {
                      await apiFetch(`/profiles/professionals/${prof.id}/toggle_active/`, { method: 'POST' });
                      fetchProfessionals();
                    }
                  }}
                >
                  {prof.user?.is_active ? 'Desativar' : 'Ativar'}
                </Button>
              </GlassCard>
            ))}
          </div>
        )}
      </div>

      <div className="w-full md:w-96 shrink-0">
        <GlassCard>
          <h2 className="text-xl font-bold mb-4">Novo Profissional</h2>
          
          {error && (
            <div className="mb-4 p-3 rounded bg-red-500/10 border border-red-500/50 text-red-500 text-sm text-center">
              {error}
            </div>
          )}

          <form onSubmit={handleCreate} className="flex flex-col gap-4">
            <div className="grid grid-cols-2 gap-2">
              <Input label="Nome" name="first_name" value={formData.first_name} onChange={handleChange} required />
              <Input label="Sobrenome" name="last_name" value={formData.last_name} onChange={handleChange} required />
            </div>
            <Input label="Email" name="email" type="email" value={formData.email} onChange={handleChange} required />
            <Input label="Senha (para login)" name="password" type="password" value={formData.password} onChange={handleChange} required />
            
            <div>
              <label className="block text-sm font-medium mb-2">Especialidades (Opcional)</label>
              <textarea 
                name="bio"
                placeholder="Ex: Especialista em luzes e cortes curtos"
                className="w-full bg-surface border border-border rounded-lg p-3 text-foreground focus:ring-2 focus:ring-primary outline-none min-h-[80px]"
                value={formData.bio}
                onChange={handleChange}
              />
            </div>
            
            <Button type="submit" variant="primary" className="mt-2">
              Cadastrar Profissional
            </Button>
          </form>
        </GlassCard>
      </div>
    </div>
  );
}
