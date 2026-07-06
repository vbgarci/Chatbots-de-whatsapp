import React, { useState, useEffect } from 'react';
import { Role, Appointment, Message } from './types';
import { INITIAL_APPOINTMENTS, INITIAL_CHAT_MESSAGES } from './initialData';
import RoleSwitcher from './components/RoleSwitcher';
import WhatsAppView from './components/WhatsAppView';
import StaffPortalView from './components/StaffPortalView';
import AppointmentDetailView from './components/AppointmentDetailView';

export default function App() {
  const [role, setRole] = useState<Role>('client');
  const [appointments, setAppointments] = useState<Appointment[]>(() => {
    const saved = localStorage.getItem('rc_appointments');
    return saved ? JSON.parse(saved) : INITIAL_APPOINTMENTS;
  });
  const [messages, setMessages] = useState<Message[]>(() => {
    const saved = localStorage.getItem('rc_chat_messages');
    return saved ? JSON.parse(saved) : INITIAL_CHAT_MESSAGES;
  });

  const [selectedAppointmentId, setSelectedAppointmentId] = useState<string | null>(null);
  
  // Booking state machine
  const [pendingBooking, setPendingBooking] = useState<{
    serviceName: string;
    date: string;
    time: string;
    serviceType: string;
  } | null>(null);
  const [isWaitingForName, setIsWaitingForName] = useState(false);

  // Sync state to local storage
  useEffect(() => {
    localStorage.setItem('rc_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('rc_chat_messages', JSON.stringify(messages));
  }, [messages]);

  // Handle outgoing messages (Client sending)
  const handleSendMessage = (text: string) => {
    const timestamp = new Date().toLocaleTimeString('es-ES', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });

    const userMsg: Message = {
      id: `msg-user-${Date.now()}`,
      sender: 'user',
      text,
      timestamp,
      type: 'text'
    };

    setMessages(prev => [...prev, userMsg]);

    // Bot Response Logic (with a small visual simulated thinking delay)
    setTimeout(() => {
      const botTimestamp = new Date().toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      });

      let botText = '';
      let botType: Message['type'] = 'text';
      let slotsData: Message['slotsData'] = undefined;

      // Lowercase text matching for smart replies
      const textLower = text.toLowerCase();

      if (isWaitingForName && pendingBooking) {
        // Name captured! Confirm reservation
        const clientName = text;
        const newApptId = `appt-${Date.now()}`;
        const newApptIdShort = `#${Math.floor(10000 + Math.random() * 90000)}-CL`;
        const phoneFormatted = `+52 55 ${Math.floor(1000 + Math.random() * 9000)} ${Math.floor(1000 + Math.random() * 9000)}`;

        const newAppointment: Appointment = {
          id: newApptId,
          clientName,
          clientId: newApptIdShort,
          phone: phoneFormatted,
          email: `${clientName.toLowerCase().replace(/[^a-z0-9]/g, '.')}@email.com`,
          service: pendingBooking.serviceName,
          serviceType: pendingBooking.serviceType,
          date: pendingBooking.date,
          time: pendingBooking.time,
          status: 'Confirmed', // Automatically confirmed on first registration
          notes: 'Cita registrada mediante Asistente Virtual de WhatsApp.',
          avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=150&auto=format&fit=crop&q=80',
          previousVisits: []
        };

        setAppointments(prev => [newAppointment, ...prev]);
        setPendingBooking(null);
        setIsWaitingForName(false);

        botText = `¡Perfecto, *${clientName}*! 🎉\n\nTu cita para *${newAppointment.service}* ha sido agendada con éxito.\n\n📅 *Fecha:* ${newAppointment.date}\n⏰ *Horario:* ${newAppointment.time}\n\nEl personal del Centro de Recuperación ha sido notificado y tu cita ya se muestra en el *Panel de Staff*. ¡Te esperamos! 🌿`;
        botType = 'success';

      } else if (textLower.includes('pilates/presoterapia')) {
        botText = '¡Excelente elección! 🧘‍♀️ Las sesiones de Pilates Reformer y Presoterapia ayudan a regenerar tejidos musculares profundamente.\n\nPor favor, selecciona un horario disponible para hoy o mañana:';
        botType = 'slots';
        slotsData = {
          serviceName: 'Pilates Reformer',
          duration: '60 mins',
          slots: ['09:00 AM', '10:00 AM', '03:00 PM', '04:30 PM']
        };
      } else if (textLower.includes('masajes')) {
        botText = 'Excelente elección. Los masajes de recuperación duran 60 minutos. 💆‍♀️\n\nPor favor, selecciona un horario disponible para hoy o mañana:';
        botType = 'slots';
        slotsData = {
          serviceName: 'Masajes de Recuperación',
          duration: '60 mins',
          slots: ['10:00 AM', '11:30 AM', '03:00 PM', '04:30 PM']
        };
      } else if (textLower.includes('citas nutrición/fisio')) {
        botText = '¡Excelente! El cuidado integral es fundamental. Nuestras citas de Nutrición y Fisioterapia tienen una duración de 60 minutos. 🍎🩺\n\nPor favor, selecciona un horario disponible para hoy o mañana:';
        botType = 'slots';
        slotsData = {
          serviceName: 'Cita Nutrición & Fisioterapia',
          duration: '60 mins',
          slots: ['09:00 AM', '11:30 AM', '02:00 PM', '05:00 PM']
        };
      } else if (textLower.includes('hablar con asesor')) {
        botText = 'Perfecto, he notificado a nuestro equipo de atención. Un asesor de Recovery Center se comunicará contigo vía WhatsApp a este número en breve para resolver tus dudas. 📞\n\n¡Que tengas un excelente día! 🌿';
        botType = 'text';
      } else if (textLower.includes('reservar para')) {
        // Formatted trigger: "Reservar para [Hoy/Mañana] a las [Horario]"
        const dayStr = textLower.includes('hoy') ? 'Hoy' : 'Mañana';
        const dateStr = dayStr === 'Hoy' ? 'Oct 24, 2023' : 'Oct 25, 2023';
        const timePart = text.split(' a las ')[1] || '10:00 AM';

        // Retrieve service name from last slots bot message
        const lastSlotsMsg = [...messages].reverse().find(m => m.type === 'slots');
        const activeService = lastSlotsMsg?.slotsData?.serviceName || 'Masaje de Recuperación';
        
        const activeType = 
          activeService.includes('Pilates') ? 'Physical Therapy' :
          activeService.includes('Fisioterapia') ? 'Physical Therapy' :
          activeService.includes('Nutrición') ? 'Nutrition' : 'Massage';

        setPendingBooking({
          serviceName: activeService,
          date: dateStr,
          time: timePart,
          serviceType: activeType
        });
        setIsWaitingForName(true);

        botText = `¡Excelente! Has seleccionado *${activeService}* para el día *${dayStr}* a las *${timePart}*.\n\nPor favor, *escribe tu nombre completo* para registrar la reserva en nuestro sistema:`;
        botType = 'text';

      } else {
        // Fallback default message
        botText = '¡Hola! 🌿 Entiendo tu consulta. Como asistente virtual de Recovery Center, puedo ayudarte a agendar citas.\n\nPor favor, selecciona una opción de nuestro *Menú Principal* o escribe una palabra clave para comenzar.';
        botType = 'menu';
      }

      const botMsg: Message = {
        id: `msg-bot-${Date.now()}`,
        sender: 'bot',
        text: botText,
        timestamp: botTimestamp,
        type: botType,
        slotsData
      };

      setMessages(prev => [...prev, botMsg]);
    }, 1000);
  };

  // Staff Portal Action: Confirm appointment
  const handleConfirmAppointment = (id: string) => {
    setAppointments(prev =>
      prev.map(appt => (appt.id === id ? { ...appt, status: 'Confirmed' } : appt))
    );
  };

  // Staff Portal Action: Update status directly
  const handleUpdateStatus = (id: string, status: Appointment['status']) => {
    setAppointments(prev =>
      prev.map(appt => (appt.id === id ? { ...appt, status } : appt))
    );
  };

  // Staff Portal Action: Save clinical notes
  const handleSaveNotes = (id: string, notes: string) => {
    setAppointments(prev =>
      prev.map(appt => (appt.id === id ? { ...appt, notes } : appt))
    );
  };

  // Pending count for Role Switcher notification badge
  const pendingAppointmentsCount = appointments.filter(a => a.status === 'Pending').length;

  return (
    <div className="flex flex-col min-h-screen bg-slate-50 font-sans">
      
      {/* Dynamic persistent top role switcher bar */}
      <RoleSwitcher
        currentRole={role}
        onChangeRole={(newRole) => {
          setRole(newRole);
          // Auto clear detail view on role switch
          setSelectedAppointmentId(null);
        }}
        pendingCount={pendingAppointmentsCount}
        totalAppointmentsCount={appointments.length}
      />

      {/* Main View rendering based on selected Role */}
      {role === 'client' ? (
        <WhatsAppView
          messages={messages}
          onSendMessage={handleSendMessage}
          onBookAppointment={(service, date, time, client) => {}}
        />
      ) : (
        // Staff Role Flow
        selectedAppointmentId ? (
          <AppointmentDetailView
            appointment={appointments.find(a => a.id === selectedAppointmentId) || appointments[0]}
            onBack={() => setSelectedAppointmentId(null)}
            onUpdateStatus={handleUpdateStatus}
            onSaveNotes={handleSaveNotes}
          />
        ) : (
          <StaffPortalView
            appointments={appointments}
            onSelectAppointment={(id) => setSelectedAppointmentId(id)}
            onConfirmAppointment={handleConfirmAppointment}
          />
        )
      )}

    </div>
  );
}
