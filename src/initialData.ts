import { Appointment, Message } from './types';

export const INITIAL_APPOINTMENTS: Appointment[] = [
  {
    id: 'appt-1',
    clientName: 'Carlos Mendoza',
    clientId: '#99482-CL',
    phone: '+52 55 1234 5678',
    email: 'carlos.mendoza@email.com',
    service: 'Pilates Reformer',
    serviceType: 'Physical Therapy',
    date: 'Oct 24, 2023',
    time: '10:00 AM',
    status: 'Confirmed',
    notes: 'Carlos reporta fatiga lumbar leve después de la última sesión. Reducir resistencia en resortes rojos hoy.',
    avatar: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDXB-BPyqE5Kz3Jt2k6zY4vp7D_5Kl-lkWxD9taJTlrTha8zCgCXxKGe62nL8zh5xtTpEDHppDbaqaYxrXvGnrkCQQIG7onj-X8b3pAuvGVhuJ1dMAvvSN2kG9Cb_xMRFia9ogLG93apw51FYjjI0rzTHtfpmEb4GT0lNYFroA-miesORirU6RQkTpMi-78jO8f3a_wA8ce1JIk8IcmpobpEAZqJgT7y4F75Zkhm3W7wmNXDUJphVBp-DmQeoy2weNYB9ZNMhb-PSmm',
    previousVisits: [
      {
        id: 'pv-1',
        dateShort: 'OCT 17',
        year: '2023',
        serviceName: 'Pilates Reformer',
        duration: '60 mins',
        status: 'Completed'
      },
      {
        id: 'pv-2',
        dateShort: 'OCT 10',
        year: '2023',
        serviceName: 'Mat Pilates',
        duration: '45 mins',
        status: 'Completed'
      }
    ]
  },
  {
    id: 'appt-2',
    clientName: 'Sarah Jenkins',
    clientId: '#44182-CL',
    phone: '+52 55 9876 5432',
    email: 'sarah.jenkins@email.com',
    service: 'Physical Therapy Session',
    serviceType: 'Physical Therapy',
    date: 'Oct 24, 2023',
    time: '09:00 AM',
    status: 'Confirmed',
    notes: 'Paciente progresa excelentemente bien con ejercicios de movilidad y fortalecimiento de manguito rotador. Dolor reportado: 2/10.',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&auto=format&fit=crop&q=80',
    previousVisits: [
      {
        id: 'pv-3',
        dateShort: 'OCT 15',
        year: '2023',
        serviceName: 'Physical Therapy',
        duration: '60 mins',
        status: 'Completed'
      }
    ]
  },
  {
    id: 'appt-3',
    clientName: 'Marcus Reed',
    clientId: '#11234-CL',
    phone: '+52 55 5555 1234',
    email: 'marcus.reed@email.com',
    service: 'Wellness Counseling',
    serviceType: 'Counseling',
    date: 'Oct 24, 2023',
    time: '10:30 AM',
    status: 'Pending',
    notes: 'Sesión inicial enfocada en el manejo de estrés crónico, balance vida-trabajo y técnicas de respiración profunda.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
    previousVisits: [
      {
        id: 'pv-4',
        dateShort: 'OCT 12',
        year: '2023',
        serviceName: 'Nutrition Consultation',
        duration: '45 mins',
        status: 'Completed'
      }
    ]
  },
  {
    id: 'appt-4',
    clientName: 'Sofia Torres',
    clientId: '#77341-CL',
    phone: '+52 55 4444 8888',
    email: 'sofia.torres@email.com',
    service: 'Masaje de Recuperación Deportiva',
    serviceType: 'Massage',
    date: 'Oct 25, 2023',
    time: '11:30 AM',
    status: 'Confirmed',
    notes: 'Atleta de triatlón. Enfoque en descarga muscular profunda de miembros inferiores.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
    previousVisits: [
      {
        id: 'pv-5',
        dateShort: 'SEP 28',
        year: '2023',
        serviceName: 'Presoterapia',
        duration: '45 mins',
        status: 'Completed'
      }
    ]
  }
];

export const INITIAL_CHAT_MESSAGES: Message[] = [
  {
    id: 'msg-1',
    sender: 'bot',
    text: '¡Hola! 👋 Bienvenido al Centro de Recuperación. Soy tu asistente virtual.',
    timestamp: '10:42 AM',
    type: 'text'
  },
  {
    id: 'msg-2',
    sender: 'bot',
    text: '¿En qué te puedo ayudar hoy? Por favor, selecciona una opción del menú:',
    timestamp: '10:42 AM',
    type: 'menu'
  }
];
