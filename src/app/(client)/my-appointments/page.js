"use client";

import React, { useEffect, useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { apiFetch } from '@/lib/api';

export default function MyAppointmentsPage() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetches from ALL tenants because the user is a client globally
    // Actually the backend `AppointmentViewSet` filters by `client__user=user`.
    // We might need to call it without a tenant header, or the backend needs to handle cross-tenant client appointments.
    // Assuming backend returns all appointments for the client if no tenant is provided (or we iterate tenants).
    // For MVP, we'll try a generic fetch.
    const fetchAppointments = async () => {
      try {
        const res = await apiFetch('/appointments/appointments/');
        if (res.ok) setAppointments(await res.json());
      } finally {
        setLoading(false);
      }
    };
    fetchAppointments();
  }, []);

  return (
    <div className="animate-fade-in">
      <h1 className="text-3xl font-bold mb-8">Meus Agendamentos</h1>
      
      {loading ? <div>Carregando...</div> : (
        <div className="flex flex-col gap-4">
          {appointments.length === 0 ? (
            <GlassCard>Você não tem nenhum agendamento futuro.</GlassCard>
          ) : appointments.map(appt => (
            <GlassCard key={appt.id} className="flex justify-between items-center">
              <div>
                <h3 className="font-bold text-lg">{appt.start_time.split('T')[0]} às {appt.start_time.split('T')[1].substring(0,5)}</h3>
                <p className="text-foreground/70 text-sm">Serviço ID: {appt.service}</p>
                <p className="text-foreground/50 text-xs mt-1">Status: {appt.status.toUpperCase()}</p>
              </div>
              <div>
                <span className="px-3 py-1 bg-primary/20 text-primary rounded-full text-sm font-medium">
                  Confirmado
                </span>
              </div>
            </GlassCard>
          ))}
        </div>
      )}
    </div>
  );
}
