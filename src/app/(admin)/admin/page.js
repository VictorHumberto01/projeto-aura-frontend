"use client";

import React, { useEffect, useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { apiFetch } from '@/lib/api';

export default function AdminDashboard() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  
  const [formData, setFormData] = useState({
    name: '', subdomain: '', city: '', owner_email: '', owner_password: ''
  });

  const loadUsers = async () => {
    try {
      const res = await apiFetch('/users/');
      if (res.ok) {
        const data = await res.json();
        setUsers(data);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleCreateSalon = async (e) => {
    e.preventDefault();
    try {
      const res = await apiFetch('/tenants/register/', {
        method: 'POST',
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        alert("Salão e Dono criados com sucesso!");
        loadUsers();
        setFormData({ name: '', subdomain: '', city: '', owner_email: '', owner_password: '' });
      } else {
        const data = await res.json();
        alert("Erro: " + JSON.stringify(data));
      }
    } catch (err) {
      alert("Erro de conexão");
    }
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-1 text-blue-500">Painel Administrativo</h1>
          <p className="text-foreground/60">Gestão global de Salões e Usuários do Aura</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Formulário de Novo Salão */}
        <div className="lg:col-span-1">
          <GlassCard>
            <h2 className="text-xl font-bold mb-4">Novo Salão (Tenant)</h2>
            <form onSubmit={handleCreateSalon} className="flex flex-col gap-4">
              <Input label="Nome do Salão" name="name" value={formData.name} onChange={handleChange} required />
              <Input label="Subdomínio (slug)" name="subdomain" value={formData.subdomain} onChange={handleChange} required />
              <Input label="Cidade" name="city" value={formData.city} onChange={handleChange} required />
              
              <div className="pt-4 border-t border-border mt-2">
                <h4 className="text-sm font-medium text-foreground/70 mb-3">Dados do Proprietário</h4>
                <div className="flex flex-col gap-4">
                  <Input label="E-mail" name="owner_email" type="email" value={formData.owner_email} onChange={handleChange} required />
                  <Input label="Senha" name="owner_password" type="password" value={formData.owner_password} onChange={handleChange} required />
                </div>
              </div>
              
              <Button type="submit" variant="primary" className="w-full mt-4 bg-blue-600 hover:bg-blue-700">
                Registrar Salão
              </Button>
            </form>
          </GlassCard>
        </div>

        {/* Lista de Usuários */}
        <div className="lg:col-span-2">
          <GlassCard className="p-0 overflow-hidden">
            <div className="p-5 border-b border-border flex justify-between items-center">
              <h2 className="text-xl font-bold">Usuários Registrados</h2>
              <span className="text-sm bg-blue-500/20 text-blue-400 px-3 py-1 rounded-full">{users.length} total</span>
            </div>
            
            {loading ? (
              <div className="p-10 text-center text-foreground/50">Carregando...</div>
            ) : (
              <div className="divide-y divide-border max-h-[600px] overflow-y-auto">
                <div className="grid grid-cols-4 p-4 font-medium text-sm text-foreground/60 bg-surface/50">
                  <div>Usuário</div>
                  <div>Papel (Role)</div>
                  <div>Tenant ID</div>
                  <div>Ações</div>
                </div>
                {users.map((u) => (
                  <div key={u.id} className="grid grid-cols-4 p-4 items-center text-sm hover:bg-surface-hover/50 transition-colors">
                    <div>
                      <div className="font-bold">{u.first_name} {u.last_name}</div>
                      <div className="text-foreground/60">{u.email}</div>
                    </div>
                    <div>
                      <span className={`px-2 py-1 rounded text-xs ${
                        u.role === 'admin' ? 'bg-purple-500/20 text-purple-400' :
                        u.role === 'owner' ? 'bg-yellow-500/20 text-yellow-400' :
                        u.role === 'staff' ? 'bg-green-500/20 text-green-400' :
                        'bg-slate-500/20 text-slate-400'
                      }`}>
                        {u.role.toUpperCase()}
                      </span>
                    </div>
                    <div className="text-foreground/60">{u.tenant || 'Global'}</div>
                    <div>
                      <button className="text-red-400 hover:text-red-300 text-xs uppercase font-bold tracking-wider">Bloquear</button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
