"use client";

import React, { useState } from 'react';
import { Button } from '@/components/ui/Button';
import { GlassCard } from '@/components/ui/GlassCard';
import { Input } from '@/components/ui/Input';

import { apiFetch } from '@/lib/api';

export default function LoginPage() {
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      // 1. Get tokens
      const res = await apiFetch('/auth/login/', {
        method: 'POST',
        body: JSON.stringify({ username: email, password }),
      });
      
      if (!res.ok) throw new Error('Credenciais inválidas');
      
      const data = await res.json();
      localStorage.setItem('access_token', data.access);
      localStorage.setItem('refresh_token', data.refresh);

      // 2. Get user profile for role/tenant
      const userRes = await apiFetch('/auth/me/');
      if (!userRes.ok) throw new Error('Erro ao carregar perfil');
      
      const userData = await userRes.json();
      localStorage.setItem('user', JSON.stringify(userData));
      
      if (userData.tenant) {
        // Find subdomain? The API /auth/me/ currently just returns tenant ID.
        // For MVP, we can just use the ID or let the backend rely on the user object.
        // Actually we need the subdomain to pass in X-Tenant-Subdomain.
        // But the middleware also falls back to `request.user.tenant` if authenticated!
        localStorage.setItem('tenant_id', userData.tenant);
      }

      // 3. Redirect based on role
      if (userData.role === 'admin') window.location.href = '/admin';
      else if (userData.role === 'owner') window.location.href = '/dashboard';
      else if (userData.role === 'staff') window.location.href = '/professional';
      else window.location.href = '/explore';

    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/3 right-1/4 w-72 h-72 bg-primary/20 rounded-full blur-[100px] -z-10 animate-pulse" />
      
      <GlassCard className="w-full max-w-md animate-slide-up">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold mb-2">Bem-vindo de volta</h1>
          <p className="text-foreground/60 text-sm">Faça login para gerenciar seu salão com o Aura</p>
        </div>

        {error && (
          <div className="mb-4 p-3 rounded bg-red-500/10 border border-red-500/50 text-red-500 text-sm text-center">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <Input 
            label="E-mail ou Usuário" 
            type="text" 
            placeholder="admin@aura.com" 
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required 
          />
          <Input 
            label="Senha" 
            type="password" 
            placeholder="••••••••" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required 
          />
          
          <div className="flex items-center justify-between mt-2">
            <label className="flex items-center gap-2 text-sm text-foreground/80 cursor-pointer">
              <input type="checkbox" className="rounded bg-surface border-border text-primary focus:ring-primary" />
              Lembrar de mim
            </label>
            <a href="#" className="text-sm text-primary hover:underline">Esqueceu a senha?</a>
          </div>

          <Button type="submit" variant="primary" className="mt-4 w-full" disabled={loading}>
            {loading ? 'Entrando...' : 'Entrar'}
          </Button>
        </form>

        <p className="mt-8 text-center text-sm text-foreground/60">
          Ainda não tem conta? <a href="/register" className="text-primary hover:underline">Cadastre-se</a>
        </p>
      </GlassCard>
    </div>
  );
}
