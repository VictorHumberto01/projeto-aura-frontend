"use client";

import React, { useEffect, useState } from 'react';
import { GlassCard } from '@/components/ui/GlassCard';
import { apiFetch } from '@/lib/api';

export default function ProfessionalDashboard() {
  const [appointments, setAppointments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [viewMode, setViewMode] = useState('day'); // 'day' | 'month'
  
  const timeSlots = ["09:00", "10:00", "11:00", "12:00", "13:00", "14:00", "15:00", "16:00", "17:00"];
  
  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  useEffect(() => {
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

  // Helper for Month View
  const getDaysInMonth = (month, year) => new Date(year, month + 1, 0).getDate();
  const getFirstDayOfMonth = (month, year) => new Date(year, month, 1).getDay();

  const daysInMonth = getDaysInMonth(currentMonth, currentYear);
  const firstDay = getFirstDayOfMonth(currentMonth, currentYear);
  const monthNames = ["Janeiro", "Fevereiro", "Março", "Abril", "Maio", "Junho", "Julho", "Agosto", "Setembro", "Outubro", "Novembro", "Dezembro"];

  // Group appointments by date
  const appointmentsByDate = {};
  appointments.forEach(appt => {
    const dateStr = appt.start_time.split('T')[0]; // YYYY-MM-DD
    if (!appointmentsByDate[dateStr]) appointmentsByDate[dateStr] = [];
    appointmentsByDate[dateStr].push(appt);
  });

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold mb-1">Minha Agenda</h1>
          <p className="text-foreground/60">Seus horários marcados no salão</p>
        </div>
        <div className="flex bg-surface p-1 rounded-lg border border-border">
          <button 
            onClick={() => setViewMode('day')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${viewMode === 'day' ? 'bg-primary text-primary-foreground shadow' : 'text-foreground/70 hover:text-primary'}`}
          >
            Visualização Diária
          </button>
          <button 
            onClick={() => setViewMode('month')}
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${viewMode === 'month' ? 'bg-primary text-primary-foreground shadow' : 'text-foreground/70 hover:text-primary'}`}
          >
            Visualização Mensal
          </button>
        </div>
      </div>

      {loading ? <div className="p-10 text-center">Carregando...</div> : (
        viewMode === 'day' ? (
          <GlassCard className="p-0 overflow-hidden">
            <div className="grid grid-cols-[80px_1fr] divide-x divide-border border-b border-border bg-surface/50">
              <div className="p-4 text-center font-medium text-foreground/60 text-sm">Hora</div>
              <div className="p-4 font-medium text-sm">Seus Agendamentos</div>
            </div>
            
            <div className="divide-y divide-border">
              {timeSlots.map((time) => {
                const apptsInSlot = appointments.filter(a => a.start_time.includes(`T${time.split(':')[0]}`));
                
                return (
                  <div key={time} className="grid grid-cols-[80px_1fr] divide-x divide-border group">
                    <div className="p-4 text-center text-foreground/60 text-sm">{time}</div>
                    <div className="p-2 min-h-[80px] relative transition-colors hover:bg-surface-hover/50 flex flex-col gap-2">
                      {apptsInSlot.length === 0 ? (
                        <div className="text-foreground/30 text-sm p-2 italic">Livre</div>
                      ) : apptsInSlot.map((appt, i) => (
                        <div key={i} className="bg-primary/10 border border-primary/30 p-3 rounded-md text-sm animate-slide-up inline-block w-max">
                          <span className="font-bold block text-primary text-base mb-1">Serviço ID: {appt.service}</span>
                          <span className="text-foreground/70 font-medium">Cliente: {appt.client}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </GlassCard>
        ) : (
          <GlassCard className="p-6">
            <h2 className="text-2xl font-bold mb-6 text-center text-primary">{monthNames[currentMonth]} {currentYear}</h2>
            <div className="grid grid-cols-7 gap-2">
              {['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'].map(day => (
                <div key={day} className="text-center font-bold text-foreground/50 py-2">{day}</div>
              ))}
              
              {/* Empty slots for days before the 1st of the month */}
              {Array.from({ length: firstDay }).map((_, i) => (
                <div key={`empty-${i}`} className="p-4 rounded-lg bg-transparent"></div>
              ))}
              
              {/* Actual days */}
              {Array.from({ length: daysInMonth }).map((_, i) => {
                const dayNum = i + 1;
                const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
                const dayAppts = appointmentsByDate[dateStr] || [];
                const isToday = dayNum === today.getDate();

                return (
                  <div key={dayNum} className={`min-h-[100px] p-2 rounded-xl border ${isToday ? 'border-primary bg-primary/5' : 'border-border bg-surface'} flex flex-col gap-1 transition-all hover:border-primary/50`}>
                    <div className={`text-right text-sm font-bold ${isToday ? 'text-primary' : 'text-foreground/70'}`}>
                      {dayNum}
                    </div>
                    {dayAppts.length > 0 && (
                      <div className="mt-1">
                        <div className="text-xs bg-primary text-primary-foreground px-2 py-1 rounded w-full text-center truncate shadow">
                          {dayAppts.length} clientes
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </GlassCard>
        )
      )}
    </div>
  );
}
