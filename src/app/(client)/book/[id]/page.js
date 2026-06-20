"use client";

import React, { useState, useEffect } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { apiFetch } from '@/lib/api';

export default function BookPage({ params }) {
  const tenantId = params.id;
  const [services, setServices] = useState([]);
  const [professionals, setProfessionals] = useState([]);
  const [date, setDate] = useState('');
  
  const [selectedService, setSelectedService] = useState('');
  const [selectedProf, setSelectedProf] = useState('');
  
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loadingSlots, setLoadingSlots] = useState(false);

  useEffect(() => {
    // Carrega serviços e profissionais usando o header X-Tenant-Subdomain
    const loadInitialData = async () => {
      const headers = { 'X-Tenant-Subdomain': tenantId };
      const sRes = await apiFetch('/catalog/services/', { headers });
      if (sRes.ok) setServices(await sRes.json());
      
      const pRes = await apiFetch('/profiles/professionals/', { headers });
      if (pRes.ok) setProfessionals(await pRes.json());
    };
    loadInitialData();
  }, [tenantId]);

  const checkAvailability = async () => {
    if (!selectedProf || !selectedService || !date) return;
    setLoadingSlots(true);
    try {
      const res = await apiFetch(`/appointments/availability/?professional_id=${selectedProf}&service_id=${selectedService}&date=${date}`, {
        headers: { 'X-Tenant-Subdomain': tenantId }
      });
      if (res.ok) {
        const data = await res.json();
        setAvailableSlots(data.slots || []);
      }
    } finally {
      setLoadingSlots(false);
    }
  };

  const handleBook = async (slot) => {
    // Slot might look like "10:00"
    // Create datetime
    const start_time = `${date}T${slot}:00`;
    
    try {
      const res = await apiFetch('/appointments/appointments/', {
        method: 'POST',
        headers: { 'X-Tenant-Subdomain': tenantId },
        body: JSON.stringify({
          professional: selectedProf,
          service: selectedService,
          start_time,
          status: 'pending'
        })
      });

      if (res.ok) {
        alert("Agendamento confirmado!");
        window.location.href = '/my-appointments';
      } else {
        alert("Erro ao agendar.");
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="animate-fade-in max-w-2xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Agendar Horário</h1>
      
      <GlassCard className="mb-6 flex flex-col gap-5">
        <div>
          <label className="block text-sm font-medium mb-2">1. Escolha o Serviço</label>
          <select 
            className="w-full bg-surface border border-border rounded-lg p-3 text-foreground focus:ring-2 focus:ring-primary outline-none"
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
          >
            <option value="">Selecione um serviço...</option>
            {services.map(s => <option key={s.id} value={s.id}>{s.name} - R$ {s.default_price}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">2. Escolha o Profissional</label>
          <select 
            className="w-full bg-surface border border-border rounded-lg p-3 text-foreground focus:ring-2 focus:ring-primary outline-none"
            value={selectedProf}
            onChange={(e) => setSelectedProf(e.target.value)}
          >
            <option value="">Selecione o profissional...</option>
            {professionals.map(p => <option key={p.id} value={p.id}>{p.user?.first_name} {p.user?.last_name}</option>)}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-2">3. Escolha a Data</label>
          <Input type="date" value={date} onChange={e => setDate(e.target.value)} />
        </div>

        <Button onClick={checkAvailability} variant="primary" className="mt-4" disabled={!selectedProf || !selectedService || !date}>
          Ver Horários Disponíveis
        </Button>
      </GlassCard>

      {availableSlots.length > 0 && (
        <GlassCard>
          <h3 className="font-bold mb-4">Horários Livres para {date}</h3>
          <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
            {availableSlots.map(slot => (
              <button 
                key={slot} 
                onClick={() => handleBook(slot)}
                className="py-2 border border-primary/50 rounded-lg text-primary hover:bg-primary hover:text-primary-foreground transition-colors"
              >
                {slot}
              </button>
            ))}
          </div>
        </GlassCard>
      )}
    </div>
  );
}
