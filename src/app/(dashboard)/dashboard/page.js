"use client";

import React, { useEffect, useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { apiFetch, getUser } from '@/lib/api';

export default function DashboardPage() {
  const [summary, setSummary] = useState(null);
  const user = getUser();

  useEffect(() => {
    const fetchSummary = async () => {
      try {
        const res = await apiFetch('/reports/dashboard/summary/');
        if (res.ok) {
          setSummary(await res.json());
        }
      } catch (err) {
        console.error("Erro ao carregar dashboard", err);
      }
    };
    fetchSummary();
  }, []);

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-1">Olá, {user?.first_name || 'Profissional'}</h1>
          <p className="text-foreground/60">Aqui está o resumo do seu salão hoje.</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
        <GlassCard hoverEffect={false}>
          <div className="text-foreground/60 text-sm font-medium mb-2">Faturamento Hoje</div>
          <div className="text-4xl font-bold text-primary">
            R$ {summary?.revenue_today?.toFixed(2) || '0.00'}
          </div>
        </GlassCard>
        
        <GlassCard hoverEffect={false}>
          <div className="text-foreground/60 text-sm font-medium mb-2">Atendimentos Hoje</div>
          <div className="text-4xl font-bold">{summary?.appointments_today_count || 0}</div>
        </GlassCard>
      </div>

      <div className="flex flex-col gap-4">
        {/* Next Appointments */}
        <div className="flex flex-col gap-4">
          <h2 className="text-xl font-bold mb-2">Próximos Clientes</h2>
          {!summary?.next_clients?.length ? (
             <div className="p-4 text-foreground/50">Nenhum cliente agendado para hoje.</div>
          ) : summary.next_clients.map((appt, i) => (
            <GlassCard key={i} className="flex justify-between items-center p-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-surface-hover flex items-center justify-center font-bold uppercase">
                  {appt.client.charAt(0)}
                </div>
                <div>
                  <h4 className="font-medium">{appt.client}</h4>
                  <p className="text-sm text-foreground/60">{appt.service}</p>
                </div>
              </div>
              <div className="text-right">
                <div className="font-bold text-primary">{appt.time}</div>
                <div className="text-xs text-foreground/50">Hoje</div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </div>
  );
}
