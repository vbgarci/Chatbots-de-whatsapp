import React, { useState, useRef, useEffect } from 'react';
import { Message, Appointment } from '../types';
import {
  ArrowLeft,
  Video,
  Phone,
  MoreVertical,
  Plus,
  Smile,
  Mic,
  Send,
  Paperclip,
  CheckCheck,
  ListTodo,
  CheckCircle,
  Leaf
} from 'lucide-react';

interface WhatsAppViewProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  onBookAppointment: (serviceName: string, date: string, time: string, clientName: string) => void;
}

export default function WhatsAppView({
  messages,
  onSendMessage,
  onBookAppointment
}: WhatsAppViewProps) {
  const [inputText, setInputText] = useState('');
  const [selectedService, setSelectedService] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<'Hoy' | 'Mañana'>('Hoy');
  const [selectedSlot, setSelectedSlot] = useState<string>('10:00 AM');
  
  // Ref for auto-scrolling
  const chatEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSend = () => {
    if (!inputText.trim()) return;
    onSendMessage(inputText);
    setInputText('');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSend();
    }
  };

  const handleSelectOption = (option: number, serviceName: string) => {
    // Simulate sending user choice as message
    onSendMessage(serviceName);
  };

  const handleConfirmBooking = () => {
    if (!selectedService) return;
    const dateStr = activeTab === 'Hoy' ? 'Oct 24, 2023' : 'Oct 25, 2023';
    
    // Simulate user choosing time slot
    onSendMessage(`Reservar para ${activeTab} a las ${selectedSlot}`);
  };

  // Determine if we need to show the slots widget inside the bot bubble
  const lastBotMessageWithSlots = [...messages]
    .reverse()
    .find(m => m.sender === 'bot' && m.type === 'slots');

  // Synchronize the selected service with the slots message
  useEffect(() => {
    if (lastBotMessageWithSlots && lastBotMessageWithSlots.slotsData) {
      setSelectedService(lastBotMessageWithSlots.slotsData.serviceName);
    } else {
      setSelectedService(null);
    }
  }, [lastBotMessageWithSlots]);

  return (
    <div className="flex-1 flex justify-center items-center p-2 sm:p-4 bg-slate-100 min-h-[calc(100vh-60px)]">
      {/* WhatsApp Phone Container */}
      <div className="w-full max-w-md h-[740px] sm:h-[780px] border-[12px] border-[#dae6d9] rounded-[2.5rem] shadow-2xl flex flex-col overflow-hidden relative bg-whatsapp-pattern animate-fade-in">
        
        {/* Status Bar Simulator */}
        <div className="h-6 w-full bg-[#075E54] flex justify-between items-center px-6 text-white text-[11px] font-medium z-20 shrink-0">
          <span>9:41</span>
          <div className="flex items-center gap-1.5">
            <span className="material-symbols-outlined !text-[12px]">signal_cellular_alt</span>
            <span className="material-symbols-outlined !text-[12px]">wifi</span>
            <span className="material-symbols-outlined !text-[12px]">battery_full</span>
          </div>
        </div>

        {/* WhatsApp Header */}
        <div className="bg-[#075E54] text-white p-3 flex items-center gap-2 shrink-0 z-10 shadow-md">
          <button className="flex items-center text-white/90 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <div className="w-10 h-10 rounded-full bg-white overflow-hidden flex items-center justify-center shrink-0 shadow-sm border border-emerald-700">
            <Leaf className="w-6 h-6 text-[#075E54]" />
          </div>
          
          <div className="flex-1 min-w-0">
            <h2 className="font-semibold text-sm truncate leading-tight">Asistente Virtual - Recovery Center</h2>
            <p className="text-[11px] text-emerald-100/90 font-light flex items-center gap-1">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block animate-pulse"></span>
              En línea
            </p>
          </div>
          
          <div className="flex gap-3 text-white/90">
            <button className="hover:bg-teal-800/50 p-1.5 rounded-full transition-colors"><Video className="w-4 h-4" /></button>
            <button className="hover:bg-teal-800/50 p-1.5 rounded-full transition-colors"><Phone className="w-4 h-4" /></button>
            <button className="hover:bg-teal-800/50 p-1.5 rounded-full transition-colors"><MoreVertical className="w-4 h-4" /></button>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 p-3 overflow-y-auto chat-scroll flex flex-col gap-3">
          {/* Date Badge */}
          <div className="flex justify-center my-1.5 shrink-0">
            <span className="bg-[#E1F3FB] text-[#4A4E54] text-[11px] px-3 py-1 rounded-lg shadow-sm font-medium uppercase tracking-wider">Hoy</span>
          </div>

          {messages.map((msg, idx) => {
            const isBot = msg.sender === 'bot';
            
            return (
              <div
                key={msg.id}
                className={`flex flex-col gap-1 max-w-[85%] ${
                  isBot ? 'self-start' : 'self-end'
                } animate-slide-up`}
              >
                {/* Regular text / menu message */}
                <div
                  className={`p-3 rounded-lg shadow-sm relative text-[14px] leading-relaxed ${
                    isBot
                      ? 'bg-white text-[#111B21] rounded-tl-none border border-slate-200'
                      : 'bg-[#DCF8C6] text-[#111B21] rounded-tr-none'
                  }`}
                >
                  {/* WhatsApp tail decoration */}
                  {isBot ? (
                    <svg className="absolute top-0 -left-2 w-3 h-3 text-white" viewBox="0 0 8 13">
                      <path d="M5.188 1H0v11.142c0 .408.497.608.78.313l6.574-6.84A1 1 0 007.03 4.195l-1.842-3.195z" fill="currentColor"></path>
                    </svg>
                  ) : (
                    <svg className="absolute top-0 -right-2 w-3 h-3 text-[#DCF8C6]" viewBox="0 0 8 13">
                      <path d="M5.188 1H0v11.142c0 .408.497.608.78.313l6.574-6.84A1 1 0 007.03 4.195l-1.842-3.195z" fill="currentColor" transform="matrix(-1 0 0 1 8 0)"></path>
                    </svg>
                  )}

                  <div className="whitespace-pre-line font-normal">{msg.text}</div>

                  {/* Date and Double ticks */}
                  <div className="flex justify-end items-center gap-1 mt-1">
                    <span className="text-[10px] text-gray-400">{msg.timestamp}</span>
                    {!isBot && (
                      <CheckCheck className="w-3.5 h-3.5 text-[#53BDEB]" />
                    )}
                  </div>
                </div>

                {/* Interactive Menu Options (WhatsApp List style) */}
                {isBot && msg.type === 'menu' && (
                  <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden flex flex-col w-[260px] -mt-1 animate-slide-up">
                    {/* List Header */}
                    <div className="p-3 border-b border-gray-100 bg-[#f0f2f5]">
                      <div className="flex items-center gap-2 mb-0.5">
                        <ListTodo className="w-4 h-4 text-[#47614a]" />
                        <h3 className="text-xs font-bold text-[#111B21]">Menú Principal</h3>
                      </div>
                      <p className="text-[11px] text-slate-500">Toca una opción para continuar</p>
                    </div>

                    {/* List Options */}
                    <div className="flex flex-col text-xs font-medium">
                      <button
                        onClick={() => handleSelectOption(1, 'Pilates/Presoterapia')}
                        className="w-full text-left px-3.5 py-2.5 border-b border-gray-100 hover:bg-gray-50 transition-colors flex items-center justify-between group text-[#00A884]"
                      >
                        <span className="group-hover:text-[#47614a] transition-colors truncate">1. Reservar Pilates/Presoterapia</span>
                        <span className="material-symbols-outlined !text-[16px] text-slate-400 group-hover:translate-x-0.5 transition-transform">chevron_right</span>
                      </button>

                      <button
                        onClick={() => handleSelectOption(2, 'Masajes')}
                        className="w-full text-left px-3.5 py-2.5 border-b border-gray-100 hover:bg-gray-50 transition-colors flex items-center justify-between group text-[#00A884]"
                      >
                        <span className="group-hover:text-[#47614a] transition-colors truncate">2. Agendar Masajes</span>
                        <span className="material-symbols-outlined !text-[16px] text-slate-400 group-hover:translate-x-0.5 transition-transform">chevron_right</span>
                      </button>

                      <button
                        onClick={() => handleSelectOption(3, 'Citas Nutrición/Fisio')}
                        className="w-full text-left px-3.5 py-2.5 border-b border-gray-100 hover:bg-gray-50 transition-colors flex items-center justify-between group text-[#00A884]"
                      >
                        <span className="group-hover:text-[#47614a] transition-colors truncate">3. Citas Nutrición/Fisio</span>
                        <span className="material-symbols-outlined !text-[16px] text-slate-400 group-hover:translate-x-0.5 transition-transform">chevron_right</span>
                      </button>

                      <button
                        onClick={() => handleSelectOption(4, 'Hablar con asesor')}
                        className="w-full text-left px-3.5 py-2.5 hover:bg-gray-50 transition-colors flex items-center justify-between group text-[#00A884]"
                      >
                        <span className="group-hover:text-[#47614a] transition-colors truncate">4. Hablar con asesor</span>
                        <span className="material-symbols-outlined !text-[16px] text-slate-400 group-hover:translate-x-0.5 transition-transform">chevron_right</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Slots Selector inside Bot Message */}
                {isBot && msg.type === 'slots' && msg.slotsData && (
                  <div className="bg-white rounded-xl shadow-md border border-slate-200 p-3 w-[270px] -mt-1 flex flex-col gap-3 animate-slide-up">
                    <div className="bg-[#ecf7e9] rounded-lg p-2.5 border border-[#c3c8bf]">
                      {/* Tabs */}
                      <div className="flex mb-2.5 border-b border-[#c3c8bf]">
                        <button
                          onClick={() => setActiveTab('Hoy')}
                          className={`flex-1 pb-1.5 text-xs font-semibold text-center transition-colors border-b-2 ${
                            activeTab === 'Hoy'
                              ? 'border-[#47614a] text-[#47614a]'
                              : 'border-transparent text-slate-500 hover:text-[#47614a]'
                          }`}
                        >
                          Hoy
                        </button>
                        <button
                          onClick={() => setActiveTab('Mañana')}
                          className={`flex-1 pb-1.5 text-xs font-semibold text-center transition-colors border-b-2 ${
                            activeTab === 'Mañana'
                              ? 'border-[#47614a] text-[#47614a]'
                              : 'border-transparent text-slate-500 hover:text-[#47614a]'
                          }`}
                        >
                          Mañana
                        </button>
                      </div>

                      {/* Slots Grid */}
                      <div className="grid grid-cols-2 gap-1.5">
                        {msg.slotsData.slots.map(slot => (
                          <button
                            key={slot}
                            onClick={() => setSelectedSlot(slot)}
                            className={`px-2 py-1.5 border rounded-md text-center text-xs font-medium transition-all ${
                              selectedSlot === slot
                                ? 'bg-[#5f7a61] text-[#efffec] border-[#47614a]'
                                : 'bg-white text-[#141e16] border-[#c3c8bf] hover:bg-slate-50'
                            }`}
                          >
                            {slot}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Confirm Button */}
                    <button
                      onClick={handleConfirmBooking}
                      className="w-full bg-[#47614a] text-white py-2 rounded-lg text-xs font-semibold hover:bg-[#5f7a61] active:scale-[0.98] transition-all flex justify-center items-center gap-1.5 shadow-sm"
                    >
                      <span>Confirmar Horario</span>
                      <CheckCircle className="w-3.5 h-3.5" />
                    </button>
                  </div>
                )}
              </div>
            );
          })}

          <div ref={chatEndRef} />
        </div>

        {/* WhatsApp Input Area */}
        <div className="bg-[#f0f2f5] p-2 flex items-center gap-2 shrink-0 z-10">
          <button className="p-2 text-slate-500 hover:bg-slate-200 rounded-full transition-colors shrink-0">
            <Plus className="w-5 h-5" />
          </button>
          
          <div className="flex-1 bg-white rounded-full px-4 py-2 flex items-center shadow-sm min-h-[40px]">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Escribe un mensaje"
              className="w-full border-none focus:ring-0 text-sm text-[#111B21] placeholder-[#8696a0] bg-transparent p-0 outline-none"
            />
            <button className="text-slate-500 hover:text-slate-700 ml-1 shrink-0">
              <Smile className="w-5 h-5" />
            </button>
          </div>

          {inputText.trim() ? (
            <button
              onClick={handleSend}
              className="bg-[#00A884] text-white p-2.5 rounded-full shadow-sm hover:bg-[#008f6f] transition-colors shrink-0 flex items-center justify-center"
            >
              <Send className="w-4 h-4" />
            </button>
          ) : (
            <button
              className="bg-[#00A884] text-white p-2.5 rounded-full shadow-sm hover:bg-[#008f6f] transition-colors shrink-0 flex items-center justify-center"
            >
              <Mic className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Safe area bottom for modern phones */}
        <div className="h-3 bg-[#f0f2f5] w-full shrink-0"></div>
      </div>
    </div>
  );
}
