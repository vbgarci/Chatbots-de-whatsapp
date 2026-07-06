import React, { useState } from 'react';
import { Appointment } from '../types';
import {
  ArrowLeft,
  Calendar,
  Clock,
  Phone,
  Mail,
  Edit,
  History,
  Star,
  ChevronRight,
  CheckCircle,
  AlertCircle,
  Check,
  ClipboardList
} from 'lucide-react';

interface AppointmentDetailViewProps {
  appointment: Appointment;
  onBack: () => void;
  onUpdateStatus: (id: string, status: Appointment['status']) => void;
  onSaveNotes: (id: string, notes: string) => void;
}

export default function AppointmentDetailView({
  appointment,
  onBack,
  onUpdateStatus,
  onSaveNotes
}: AppointmentDetailViewProps) {
  const [notesText, setNotesText] = useState(appointment.notes);
  const [showSavedToast, setShowSavedToast] = useState(false);

  const handleSaveNotes = () => {
    onSaveNotes(appointment.id, notesText);
    setShowSavedToast(true);
    setTimeout(() => {
      setShowSavedToast(false);
    }, 3000);
  };

  const handleStatusToggle = () => {
    // Cycles: Pending -> Confirmed -> Completed -> Cancelled
    let nextStatus: Appointment['status'] = 'Confirmed';
    if (appointment.status === 'Confirmed') {
      nextStatus = 'Completed';
    } else if (appointment.status === 'Completed') {
      nextStatus = 'Cancelled';
    } else if (appointment.status === 'Cancelled') {
      nextStatus = 'Pending';
    } else if (appointment.status === 'Pending') {
      nextStatus = 'Confirmed';
    }
    onUpdateStatus(appointment.id, nextStatus);
  };

  const handleCancelAppointment = () => {
    onUpdateStatus(appointment.id, 'Cancelled');
  };

  return (
    <div className="bg-slate-50 min-h-screen pb-24 md:pb-8 animate-fade-in text-[#141e16]">
      
      {/* Top Header Navigation Bar */}
      <header className="w-full top-0 sticky z-30 bg-white shadow-[0_4px_20px_rgba(51,61,52,0.05)] border-b border-slate-100">
        <div className="flex justify-between items-center px-6 h-16 w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-3">
            <button
              onClick={onBack}
              className="p-2 text-slate-500 hover:text-[#47614a] hover:bg-slate-100 rounded-full transition-all active:scale-95 shrink-0"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <h1 className="text-lg font-bold text-[#47614a] tracking-tight">Recovery Center</h1>
          </div>
          
          <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200">
            <img
              alt="Staff avatar"
              className="w-full h-full object-cover"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCVHIXNtEy3ipbm4lVrSL9XPsGw4YKTaO2SSjMRVTsw2487R7YQ0HMqb7Am7rorM-D2Fon6SlZP07LVL05tuUlpZbAtte_v0uiyI-E0QAW-hut_HgyDaj8Cep8WgTZAOytkfDsqOSECxJKx59_wBmZ4EuMIfDU4VjowshnLQia_Ub-9owMb8tk7ThP67AvfvkMtN3N5Ign1PH3HQYOr_YSIXabIxbmPrtLIX0-1_bg9joIkryvcuxTAsGB3J4ipvXL1No3uvx8DPUwp"
            />
          </div>
        </div>
      </header>

      {/* Main Container Wrapper */}
      <div className="px-4 py-6 max-w-4xl mx-auto space-y-6">
        
        {/* Breadcrumb & Top Actions */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 animate-slide-up">
          <div>
            <button
              onClick={onBack}
              className="flex items-center gap-1 text-xs text-slate-400 hover:text-[#47614a] transition-colors mb-1.5 uppercase font-semibold tracking-wider"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Back to Schedule</span>
            </button>
            <h2 className="text-2xl md:text-3xl font-bold text-slate-800 tracking-tight">Gestión de Cita</h2>
          </div>

          <div className="flex gap-2.5">
            <button
              onClick={handleCancelAppointment}
              className="flex-1 md:flex-initial px-5 py-2.5 rounded-lg border border-slate-300 text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 transition-colors active:scale-95 shadow-sm"
            >
              Cancelar Cita
            </button>
            
            <button
              onClick={handleStatusToggle}
              className="flex-1 md:flex-initial px-5 py-2.5 rounded-lg bg-[#47614a] text-white hover:bg-[#5f7a61] transition-all font-semibold text-xs active:scale-95 shadow-sm flex items-center justify-center gap-1.5"
            >
              <span>
                {appointment.status === 'Confirmed' ? 'Registrar Check-In' :
                 appointment.status === 'Completed' ? 'Cambiar a Pendiente' : 'Confirmar Cita'}
              </span>
            </button>
          </div>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 items-start">
          
          {/* Client Profile Card (col-span-4) */}
          <div className="md:col-span-4 bg-white rounded-xl p-5 border border-slate-200 shadow-[0_4px_20px_rgba(51,61,52,0.03)] flex flex-col items-center text-center animate-slide-up">
            <div className="relative mb-3.5">
              <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-[#e6f1e4] shadow-sm">
                <img
                  alt="Client Profile"
                  className="w-full h-full object-cover"
                  src={appointment.avatar}
                />
              </div>
              <div className="absolute bottom-0.5 right-0.5 w-6.5 h-6.5 bg-[#b5d8fe] text-[#264969] rounded-full flex items-center justify-center border-2 border-white shadow-sm">
                <Star className="w-3.5 h-3.5 fill-current" />
              </div>
            </div>

            <h3 className="text-lg font-bold text-slate-800">{appointment.clientName}</h3>
            <p className="text-xs text-slate-400 mb-5">{appointment.clientId}</p>
            
            <div className="w-full space-y-2.5">
              {/* WhatsApp Button */}
              <a
                href={`https://wa.me/${appointment.phone.replace(/[\s+]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-2.5 rounded-lg border border-[#3f6182] text-[#3f6182] bg-white hover:bg-slate-50 transition-colors text-xs font-semibold"
              >
                {/* Whatsapp logo path */}
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884M21 2A11.85 11.85 0 0 0 12.05 0C5.49 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.9 11.9 0 0 0 5.69 1.45h.01c6.55 0 11.89-5.34 11.89-11.89A11.85 11.85 0 0 0 21 2Z" />
                </svg>
                <span>{appointment.phone}</span>
              </a>

              {/* Email Button */}
              <a
                href={`mailto:${appointment.email}`}
                className="w-full flex items-center justify-center gap-2.5 py-2.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors text-xs font-semibold"
              >
                <Mail className="w-4 h-4 text-slate-500" />
                <span>Contactar por Email</span>
              </a>
            </div>
          </div>

          {/* Appointment Details & Internal Notes (col-span-8) */}
          <div className="md:col-span-8 flex flex-col gap-5">
            
            {/* Details Box */}
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-[0_4px_20px_rgba(51,61,52,0.03)] space-y-4 animate-slide-up">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-slate-800 tracking-tight">{appointment.service}</h3>
                  <p className="text-xs text-slate-400">
                    {appointment.serviceType === 'Physical Therapy' ? 'Fisioterapia Avanzada' : 'Terapia y Recuperación'} • 60 mins
                  </p>
                </div>
                
                {/* Dynamic Status Badge */}
                <span className={`inline-flex px-3 py-1 text-xs font-semibold rounded-full border ${
                  appointment.status === 'Confirmed' ? 'bg-[#e6f1e4] text-[#47614a] border-[#b1ceb1]' :
                  appointment.status === 'Completed' ? 'bg-blue-50 text-blue-700 border-blue-200' :
                  appointment.status === 'Cancelled' ? 'bg-red-50 text-red-700 border-red-200' :
                  'bg-amber-50 text-amber-700 border-amber-200 animate-pulse'
                }`}>
                  {appointment.status === 'Confirmed' ? 'Confirmada' :
                   appointment.status === 'Completed' ? 'Completada' :
                   appointment.status === 'Cancelled' ? 'Cancelada' : 'Pendiente'}
                </span>
              </div>

              {/* Time and Date cards */}
              <div className="grid grid-cols-2 gap-3.5 pt-1.5">
                {/* Date */}
                <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-[#ecf7e9] text-[#47614a] flex items-center justify-center shrink-0">
                    <Calendar className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider leading-none">Fecha</p>
                    <p className="text-sm font-semibold text-slate-800 mt-1">{appointment.date}</p>
                  </div>
                </div>

                {/* Time */}
                <div className="p-3.5 bg-slate-50 rounded-lg border border-slate-200 flex items-center gap-3">
                  <div className="w-9 h-9 rounded-full bg-blue-50 text-[#3f6182] flex items-center justify-center shrink-0">
                    <Clock className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider leading-none">Horario</p>
                    <p className="text-sm font-semibold text-slate-800 mt-1">{appointment.time}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Internal Notes Box */}
            <div className="bg-white rounded-xl p-5 border border-slate-200 shadow-[0_4px_20px_rgba(51,61,52,0.03)] flex-1 flex flex-col relative animate-slide-up">
              {showSavedToast && (
                <div className="absolute top-4 right-4 bg-emerald-600 text-white text-xs px-3 py-1.5 rounded-md shadow-md font-semibold flex items-center gap-1.5 z-10 transition-all duration-300">
                  <Check className="w-3.5 h-3.5" />
                  <span>¡Notas guardadas!</span>
                </div>
              )}

              <div className="flex items-center gap-2 mb-1.5">
                <ClipboardList className="w-5 h-5 text-[#3f6182]" />
                <h3 className="text-base font-bold text-slate-800">Notas Internas</h3>
              </div>
              <p className="text-xs text-slate-400 mb-3.5">Estas notas son de uso clínico exclusivo y no se comparten con el cliente.</p>
              
              <textarea
                value={notesText}
                onChange={(e) => setNotesText(e.target.value)}
                placeholder="Añade observaciones clínicas sobre el progreso del paciente, dolencias específicas, restricciones físicas..."
                className="w-full flex-1 min-h-[140px] p-3 rounded-lg border border-slate-200 bg-slate-50 focus:border-[#47614a] focus:ring-1 focus:ring-[#47614a] outline-none transition-all resize-none text-xs text-slate-800 placeholder-slate-400/70"
              />
              
              <div className="mt-3.5 flex justify-end">
                <button
                  onClick={handleSaveNotes}
                  className="px-5 py-2 rounded-lg bg-slate-100 text-slate-700 hover:bg-[#e6f1e4] hover:text-[#47614a] transition-all font-semibold text-xs border border-slate-200 active:scale-95 shadow-sm"
                >
                  Guardar Notas
                </button>
              </div>
            </div>

          </div>

          {/* Previous Visits Table (col-span-12) */}
          <div className="md:col-span-12 bg-white rounded-xl p-5 border border-slate-200 shadow-[0_4px_20px_rgba(51,61,52,0.03)] space-y-4 animate-slide-up">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <History className="w-5 h-5 text-[#47614a]" />
                <h3 className="text-base font-bold text-slate-800">Historial de Visitas</h3>
              </div>
              <button className="text-xs text-[#3f6182] font-semibold hover:underline">Ver Todo</button>
            </div>

            <div className="divide-y divide-slate-100">
              {appointment.previousVisits && appointment.previousVisits.length > 0 ? (
                appointment.previousVisits.map((visit) => (
                  <div
                    key={visit.id}
                    className="flex items-center justify-between py-3 hover:bg-slate-50 transition-colors rounded-lg px-1.5"
                  >
                    <div className="flex items-center gap-3.5">
                      <div className="w-11 h-11 rounded-lg bg-slate-100 flex flex-col items-center justify-center shrink-0 border border-slate-200">
                        <span className="text-[9px] font-bold text-[#47614a] leading-none uppercase">{visit.dateShort.split(' ')[0]}</span>
                        <span className="text-sm font-extrabold text-slate-800 mt-0.5 leading-none">{visit.dateShort.split(' ')[1]}</span>
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-800">{visit.serviceName}</p>
                        <p className="text-xs text-slate-400">Completada • {visit.duration}</p>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-slate-400" />
                  </div>
                ))
              ) : (
                <p className="text-xs text-slate-400 py-2.5 text-center">No hay visitas previas registradas para este paciente.</p>
              )}
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
