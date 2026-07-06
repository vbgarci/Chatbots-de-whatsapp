import React from 'react';
import { Role } from '../types';
import { Sparkles, MessageSquare, ShieldAlert } from 'lucide-react';

interface RoleSwitcherProps {
  currentRole: Role;
  onChangeRole: (role: Role) => void;
  pendingCount: number;
  totalAppointmentsCount: number;
}

export default function RoleSwitcher({
  currentRole,
  onChangeRole,
  pendingCount,
  totalAppointmentsCount
}: RoleSwitcherProps) {
  return (
    <div className="bg-[#47614a] text-[#efffec] py-2 px-4 shadow-md flex flex-col md:flex-row justify-between items-center gap-2 text-xs border-b border-[#5f7a61]">
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center justify-center p-1 bg-[#5f7a61] rounded-full text-white animate-pulse">
          <Sparkles className="w-3.5 h-3.5" />
        </span>
        <span className="font-medium text-[11px] md:text-xs">
          <strong>Demostración Interactiva:</strong> Reserva en el chat de WhatsApp y mira cómo se actualiza el Panel del Staff en tiempo real.
        </span>
      </div>

      <div className="flex items-center bg-[#3a503c] p-1 rounded-lg border border-[#5f7a61] gap-1 shrink-0">
        <button
          onClick={() => onChangeRole('client')}
          className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 transition-all font-medium ${
            currentRole === 'client'
              ? 'bg-[#47614a] text-white shadow-sm'
              : 'text-[#cceacc]/80 hover:text-white hover:bg-[#47614a]/35'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>📲 Chatbot WhatsApp</span>
        </button>

        <button
          onClick={() => onChangeRole('staff')}
          className={`px-3 py-1.5 rounded-md flex items-center gap-1.5 transition-all font-medium relative ${
            currentRole === 'staff'
              ? 'bg-[#47614a] text-white shadow-sm'
              : 'text-[#cceacc]/80 hover:text-white hover:bg-[#47614a]/35'
          }`}
        >
          <ShieldAlert className="w-3.5 h-3.5" />
          <span>🏥 Panel del Staff</span>
          {pendingCount > 0 && (
            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#ba1a1a] text-white text-[9px] font-bold animate-bounce shadow-sm">
              {pendingCount}
            </span>
          )}
        </button>
      </div>
    </div>
  );
}
