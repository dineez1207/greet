import React from 'react';

interface ActionButtonsProps {
  hasImage: boolean;
  onSend: (method: 'whatsapp' | 'email') => void;
  onSchedule: () => void;
}

export const ActionButtons: React.FC<ActionButtonsProps> = ({ hasImage, onSend, onSchedule }) => {
  if (!hasImage) return null;

  return (
    <div className="flex flex-col md:flex-row justify-center gap-4 mt-8 mb-20">
      <div className="relative group">
        <button className="w-full md:w-auto px-8 py-3 bg-ink text-white font-sans text-xs uppercase tracking-widest font-bold hover:bg-user-green transition-colors">
          Send Now
        </button>
        <div className="absolute bottom-full mb-2 left-1/2 -translate-x-1/2 hidden group-hover:flex flex-col gap-1 bg-white shadow-lg p-2 border border-gray-100 min-w-[150px]">
          <button onClick={() => onSend('email')} className="text-left px-4 py-2 hover:bg-gray-50 text-xs font-sans">Via Email</button>
          <button onClick={() => onSend('whatsapp')} className="text-left px-4 py-2 hover:bg-gray-50 text-xs font-sans">Via WhatsApp</button>
        </div>
      </div>

      <button 
        onClick={onSchedule}
        className="px-8 py-3 border border-ink text-ink font-sans text-xs uppercase tracking-widest font-bold hover:bg-gray-50 transition-colors"
      >
        Schedule
      </button>
    </div>
  );
};