"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { Input } from '@/components/ui/Input';

import { apiFetch } from '@/lib/api';

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    username: '',
    email: '',
    password: '',
    city: ''
  });
  const [error, setError] = useState('');

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // In Aura, the open register forces 'client' role and requires a city
      // username is required by Django User model
      const payload = {
        ...formData,
        username: formData.email.split('@')[0], // generate a username
      };

      const res = await apiFetch('/auth/register/', {
        method: 'POST',
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        const data = await res.json();
        throw data; // throw object to catch block
      }

      window.location.href = '/login';
    } catch (err) {
      console.error("Registration error:", err);
      
      if (err && typeof err === 'object' && !(err instanceof Error)) {
        // Parse Django validation errors
        const messages = [];
        for (const [key, value] of Object.entries(err)) {
          if (Array.isArray(value)) {
            // value[0] might be "Esta senha é muito curta..."
            messages.push(`${value[0]}`);
          } else if (typeof value === 'string') {
            messages.push(value);
          }
        }
        setError(messages.join(' | ') || "Erro de validação. Verifique os dados.");
      } else {
        setError("Erro de rede ou servidor. Tente novamente mais tarde.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[120px] -z-10 animate-pulse" />
      
      <GlassCard className="w-full max-w-lg animate-slide-up">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Crie sua Conta</h1>
          <p className="text-foreground/60 text-sm">Junte-se à plataforma premium de gestão de salões</p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded bg-red-500/10 border border-red-500/50 text-red-500 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <div className="grid grid-cols-2 gap-4">
            <Input label="Nome" name="first_name" type="text" placeholder="João" value={formData.first_name} onChange={handleChange} required />
            <Input label="Sobrenome" name="last_name" type="text" placeholder="Silva" value={formData.last_name} onChange={handleChange} required />
          </div>
          <Input label="E-mail" name="email" type="email" placeholder="joao@exemplo.com" value={formData.email} onChange={handleChange} required />
          <Input label="Cidade (Sua região)" name="city" type="text" placeholder="São Paulo" value={formData.city} onChange={handleChange} required />
          <Input label="Senha" name="password" type="password" placeholder="••••••••" value={formData.password} onChange={handleChange} required />
          
          <Button type="submit" variant="primary" className="mt-6 w-full" disabled={loading}>
            {loading ? 'Criando...' : 'Cadastrar'}
          </Button>
        </form>

        <p className="mt-8 text-center text-sm text-foreground/60">
          Já tem uma conta? <a href="/login" className="text-primary hover:underline">Faça Login</a>
        </p>
      </GlassCard>
    </div>
  );
}
