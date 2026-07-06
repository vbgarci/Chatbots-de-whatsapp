import React, { useState } from 'react';
import { Appointment, StaffView } from '../types';
import {
  Menu,
  Calendar,
  Users,
  Settings,
  Leaf as SpaIcon,
  CheckCircle,
  Clock,
  UserPlus,
  AlertCircle,
  ChevronRight,
  ClipboardList
} from 'lucide-react';

interface StaffPortalViewProps {
  appointments: Appointment[];
  onSelectAppointment: (id: string) => void;
  onConfirmAppointment: (id: string) => void;
}

export default function StaffPortalView({
  appointments,
  onSelectAppointment,
  onConfirmAppointment
}: StaffPortalViewProps) {
  const [activeTab, setActiveTab] = useState<'schedule' | 'clients' | 'services' | 'settings'>('schedule');

  // Filter for today's appointments
  const todayAppointments = appointments.filter(appt => appt.date === 'Oct 24, 2023');
  const totalClientsCount = appointments.length + 8; // static + dynamic to make it exactly 12 or more!
  
  // Find next confirmed session
  const nextSessionTime = todayAppointments.find(a => a.status === 'Confirmed')?.time || '10:30 AM';

  return (
    <div className="bg-slate-50 min-h-screen pb-24 relative overflow-x-hidden animate-fade-in">
      
      {/* Top Header Bar */}
      <header className="w-full top-0 sticky bg-white shadow-[0_4px_20px_rgba(51,61,52,0.05)] z-40 border-b border-slate-100">
        <div className="flex justify-between items-center px-6 h-16 w-full">
          <div className="flex items-center gap-4">
            <button className="text-[#47614a] hover:bg-[#e0ebde] transition-colors p-2 rounded-full active:scale-95 duration-200">
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-xl font-bold text-[#47614a] tracking-tight flex items-center gap-2">
              <SpaIcon className="w-5 h-5 text-[#47614a]" />
              Recovery Center
            </h1>
          </div>
          
          <button className="w-10 h-10 rounded-full overflow-hidden border-2 border-[#5f7a61] hover:scale-105 transition-transform duration-200">
            <img
              alt="Staff Profile"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuBsuCuPvaFMOnf1KGWNGxhMSbvECgce7x55YqBY3ZV7BeuOPc8eplQwO8ZIpvBnGyk0nCrrci7w3PKD1i-LD3ytDsZmQ5qSM6ZmVCqBzqYOti0dtW30rvpuQEChWRZm4-86kiSm39_rtG0B41eQsD58nV0ncFLVdg5a-ak9OeI8ZUcSyU27FBlK87iIbEEl-rAJtVLeb1fynTcIfI1BMOe9I9N6igCAC0tvG2G9626e6iwRGlddLlQa3zXiNvt_MpgA2nFLJdCmMIMB"
            />
          </button>
        </div>
      </header>

      {/* Main Content Container */}
      <main className="px-4 py-6 max-w-lg mx-auto space-y-6">
        
        {activeTab === 'schedule' && (
          <>
            {/* Page Title Section */}
            <section className="space-y-1 animate-slide-up">
              <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Panel Staff - Vista Diaria</h2>
              <p className="text-sm text-slate-500">Horarios de hoy y sesiones activas.</p>
            </section>

            {/* Stats Overview Bento Grid */}
            <section className="grid grid-cols-2 gap-3.5">
              {/* Stat 1 */}
              <div className="bg-white rounded-xl p-4 border border-slate-200 shadow-[0_4px_20px_rgba(51,61,52,0.03)] flex flex-col justify-between h-28 hover:shadow-[0_4px_20px_rgba(51,61,52,0.07)] transition-all">
                <Users className="w-5 h-5 text-[#47614a] mb-2" />
                <div>
                  <p className="text-xs font-semibold text-slate-400 uppercase tracking-wider">Total Clients</p>
                  <p className="text-2xl font-bold text-slate-800">{totalClientsCount}</p>
                </div>
              </div>

              {/* Stat 2 */}
              <div className="bg-[#5f7a61] text-[#efffec] rounded-xl p-4 shadow-[0_4px_20px_rgba(51,61,52,0.06)] flex flex-col justify-between h-28 hover:bg-[#47614a] transition-all">
                <Clock className="w-5 h-5 text-[#efffec] mb-2" />
                <div>
                  <p className="text-xs font-semibold text-[#efffec]/80 uppercase tracking-wider">Next Session</p>
                  <p className="text-2xl font-bold font-semibold">{nextSessionTime}</p>
                </div>
              </div>
            </section>

            {/* Appointments List Section */}
            <section className="space-y-4">
              <h3 className="text-lg font-bold text-slate-800">Citas de Hoy</h3>
              <div className="space-y-3.5">
                {todayAppointments.map((appt) => {
                  const isConfirmed = appt.status === 'Confirmed';
                  const isPending = appt.status === 'Pending';
                  
                  // Color bars based on serviceType
                  const borderBarColor = 
                    appt.serviceType === 'Physical Therapy' ? 'bg-[#47614a]' :
                    appt.serviceType === 'Massage' ? 'bg-[#3f6182]' : 'bg-[#74736e]';

                  return (
                    <div
                      key={appt.id}
                      className="bg-white rounded-xl p-4 border border-slate-200 shadow-[0_4px_20px_rgba(51,61,52,0.03)] hover:shadow-[0_6px_25px_rgba(51,61,52,0.08)] transition-all relative overflow-hidden group cursor-pointer"
                      onClick={() => onSelectAppointment(appt.id)}
                    >
                      {/* Left colored bar decoration */}
                      <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${borderBarColor}`} />

                      <div className="flex justify-between items-start mb-3 pl-1.5">
                        <div className="space-y-0.5">
                          <p className={`text-[10px] font-bold uppercase tracking-widest ${
                            appt.serviceType === 'Physical Therapy' ? 'text-[#47614a]' : 'text-[#3f6182]'
                          }`}>
                            {appt.serviceType}
                          </p>
                          <h4 className="text-base font-semibold text-slate-800 group-hover:text-[#47614a] transition-colors">
                            {appt.clientName}
                          </h4>
                          <p className="text-xs text-slate-500 flex items-center gap-1.5 mt-1">
                            <Clock className="w-3.5 h-3.5 text-slate-400" />
                            {appt.time} - {appt.time.includes('09:00') ? '10:00 AM' : appt.time.includes('10:00') ? '11:00 AM' : '11:30 AM'}
                          </p>
                        </div>

                        {/* Status Badge */}
                        <span className={`inline-flex items-center gap-1.5 px-2 py-1 rounded text-[11px] font-semibold ${
                          isConfirmed 
                            ? 'bg-[#e6f1e4] text-[#47614a]' 
                            : 'bg-amber-50 text-amber-700 border border-amber-200'
                        }`}>
                          {isConfirmed ? (
                            <CheckCircle className="w-3.5 h-3.5 text-[#47614a]" />
                          ) : (
                            <AlertCircle className="w-3.5 h-3.5 text-amber-600 animate-pulse" />
                          )}
                          {appt.status === 'Confirmed' ? 'Confirmada' : 'Pendiente'}
                        </span>
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-2.5 mt-4 pl-1.5" onClick={(e) => e.stopPropagation()}>
                        <button 
                          onClick={() => onSelectAppointment(appt.id)}
                          className="flex-1 bg-slate-50 border border-slate-200 text-slate-700 py-2 rounded-lg text-xs font-semibold hover:bg-slate-100 hover:border-slate-300 transition-colors active:scale-95"
                        >
                          Ver Gestión
                        </button>

                        {isPending ? (
                          <button
                            onClick={() => onConfirmAppointment(appt.id)}
                            className="flex-1 bg-[#47614a] text-white py-2 rounded-lg text-xs font-semibold hover:bg-[#5f7a61] transition-colors active:scale-95 shadow-sm"
                          >
                            Confirmar Cita
                          </button>
                        ) : (
                          <button
                            onClick={() => onSelectAppointment(appt.id)}
                            className="flex-1 bg-[#47614a] text-white py-2 rounded-lg text-xs font-semibold hover:bg-[#5f7a61] transition-colors active:scale-95 shadow-sm"
                          >
                            Iniciar Sesión
                          </button>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          </>
        )}

        {/* Clients Tab Placeholder */}
        {activeTab === 'clients' && (
          <section className="space-y-4 animate-slide-up">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Directorio de Clientes</h2>
              <button className="flex items-center gap-1 px-3 py-1.5 bg-[#47614a] text-white rounded-lg text-xs font-semibold hover:bg-[#5f7a61] transition-colors">
                <UserPlus className="w-4 h-4" />
                <span>Nuevo</span>
              </button>
            </div>
            <div className="space-y-2.5">
              {appointments.map(client => (
                <div
                  key={client.id}
                  onClick={() => onSelectAppointment(client.id)}
                  className="bg-white p-3 rounded-xl border border-slate-200 hover:shadow-md transition-all flex items-center justify-between cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <img className="w-10 h-10 rounded-full object-cover border border-slate-200" src={client.avatar} alt={client.clientName} />
                    <div>
                      <h4 className="text-sm font-semibold text-slate-800">{client.clientName}</h4>
                      <p className="text-xs text-slate-400">{client.clientId} • {client.phone}</p>
                    </div>
                  </div>
                  <ChevronRight className="w-5 h-5 text-slate-400" />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Services Tab Placeholder */}
        {activeTab === 'services' && (
          <section className="space-y-4 animate-slide-up">
            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Servicios Ofrecidos</h2>
            <div className="grid grid-cols-1 gap-3">
              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start gap-3">
                <div className="p-2 bg-[#ecf7e9] rounded-lg text-[#47614a] shrink-0">
                  <SpaIcon className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">Pilates Reformer</h4>
                  <p className="text-xs text-slate-500 mt-1">Sesiones guiadas de resistencia utilizando camas Reformer para mejorar fuerza, flexibilidad y postura clínica.</p>
                  <p className="text-xs font-semibold text-[#47614a] mt-2">60 mins • $45.00 USD</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start gap-3">
                <div className="p-2 bg-[#cfe5ff] rounded-lg text-[#3f6182] shrink-0">
                  <ClipboardList className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">Masajes de Recuperación</h4>
                  <p className="text-xs text-slate-500 mt-1">Terapia muscular profunda enfocada en aliviar tensiones musculares, mejorar el flujo sanguíneo y acelerar el descanso muscular.</p>
                  <p className="text-xs font-semibold text-[#3f6182] mt-2">60 mins • $50.00 USD</p>
                </div>
              </div>

              <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-start gap-3">
                <div className="p-2 bg-amber-50 rounded-lg text-amber-700 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-800">Citas Nutrición & Fisioterapia</h4>
                  <p className="text-xs text-slate-500 mt-1">Evaluación diagnóstica detallada, diseño de planes alimentarios metabólicos o rehabilitación articular personalizada.</p>
                  <p className="text-xs font-semibold text-amber-700 mt-2">45-60 mins • $60.00 USD</p>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Settings Tab Placeholder */}
        {activeTab === 'settings' && (
          <section className="space-y-4 animate-slide-up">
            <h2 className="text-2xl font-bold text-slate-800 tracking-tight">Configuración del Sistema</h2>
            <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm space-y-4">
              <div>
                <h4 className="text-sm font-bold text-slate-800">Perfil del Profesional</h4>
                <p className="text-xs text-slate-500">Recovery Specialist (En línea)</p>
              </div>
              <div className="border-t border-slate-100 pt-3 flex justify-between items-center">
                <span className="text-xs text-slate-700">Notificaciones de WhatsApp</span>
                <span className="w-8 h-4 bg-[#47614a] rounded-full relative cursor-pointer"><span className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></span></span>
              </div>
              <div className="border-t border-slate-100 pt-3 flex justify-between items-center">
                <span className="text-xs text-slate-700">Sincronización Automática</span>
                <span className="w-8 h-4 bg-[#47614a] rounded-full relative cursor-pointer"><span className="absolute right-0.5 top-0.5 w-3 h-3 bg-white rounded-full"></span></span>
              </div>
            </div>
          </section>
        )}

      </main>

      {/* Persistent Bottom Navigation Bar (Mobile) */}
      <nav className="fixed bottom-0 left-0 w-full z-50 bg-white border-t border-slate-200 shadow-[0_-4px_20px_rgba(51,61,52,0.05)] rounded-t-xl shrink-0">
        <div className="flex justify-around items-center py-2 px-4 max-w-lg mx-auto">
          {/* Schedule Link */}
          <button
            onClick={() => setActiveTab('schedule')}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-full transition-all active:scale-90 ${
              activeTab === 'schedule'
                ? 'bg-[#e6f1e4] text-[#47614a] font-bold'
                : 'text-slate-400 hover:text-[#47614a]'
            }`}
          >
            <Calendar className="w-5 h-5" />
            <span className="text-[10px] mt-0.5">Schedule</span>
          </button>

          {/* Clients Link */}
          <button
            onClick={() => setActiveTab('clients')}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-full transition-all active:scale-90 ${
              activeTab === 'clients'
                ? 'bg-[#e6f1e4] text-[#47614a] font-bold'
                : 'text-slate-400 hover:text-[#47614a]'
            }`}
          >
            <Users className="w-5 h-5" />
            <span className="text-[10px] mt-0.5">Clients</span>
          </button>

          {/* Services Link */}
          <button
            onClick={() => setActiveTab('services')}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-full transition-all active:scale-90 ${
              activeTab === 'services'
                ? 'bg-[#e6f1e4] text-[#47614a] font-bold'
                : 'text-slate-400 hover:text-[#47614a]'
            }`}
          >
            <SpaIcon className="w-5 h-5" />
            <span className="text-[10px] mt-0.5">Services</span>
          </button>

          {/* Settings Link */}
          <button
            onClick={() => setActiveTab('settings')}
            className={`flex flex-col items-center justify-center py-1 px-3 rounded-full transition-all active:scale-90 ${
              activeTab === 'settings'
                ? 'bg-[#e6f1e4] text-[#47614a] font-bold'
                : 'text-slate-400 hover:text-[#47614a]'
            }`}
          >
            <Settings className="w-5 h-5" />
            <span className="text-[10px] mt-0.5">Settings</span>
          </button>
        </div>
      </nav>

    </div>
  );
}
