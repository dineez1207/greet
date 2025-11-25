import React, { useState } from 'react';
import { ScheduledTask } from '../../types';

interface ScheduleModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (config: Partial<ScheduledTask>) => void;
}

export const ScheduleModal: React.FC<ScheduleModalProps> = ({ isOpen, onClose, onConfirm }) => {
  const [frequency, setFrequency] = useState<ScheduledTask['frequency']>('once');
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');

  if (!isOpen) return null;

  const handleConfirm = () => {
    const timestamp = new Date(`${date}T${time}`).getTime();
    if (isNaN(timestamp)) {
      alert("Please select a valid date and time.");
      return;
    }
    onConfirm({ frequency, nextRun: timestamp });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-white/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-paper border border-gray-200 shadow-2xl p-8 max-w-md w-full">
        <h2 className="font-serif text-3xl mb-6 text-ink">Schedule Dispatch</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Frequency</label>
            <select 
              value={frequency} 
              onChange={(e) => setFrequency(e.target.value as any)}
              className="w-full bg-transparent border-b border-gray-300 py-2 font-serif text-user-green"
            >
              <option value="once">One Time</option>
              <option value="daily">Daily</option>
              <option value="weekly">Weekly</option>
              <option value="monthly">Monthly</option>
              <option value="yearly">Yearly</option>
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Date</label>
              <input 
                type="date" 
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full bg-transparent border-b border-gray-300 py-2 font-serif text-user-green"
              />
            </div>
            <div>
               <label className="block text-xs font-bold uppercase tracking-widest text-gray-500 mb-2">Time</label>
              <input 
                type="time" 
                value={time}
                onChange={(e) => setTime(e.target.value)}
                className="w-full bg-transparent border-b border-gray-300 py-2 font-serif text-user-green"
              />
            </div>
          </div>

          <div className="pt-4 flex gap-4">
            <button 
              onClick={handleConfirm}
              className="flex-1 bg-ink text-white py-3 font-sans text-xs uppercase tracking-widest hover:bg-user-green transition-colors"
            >
              Confirm
            </button>
            <button 
              onClick={onClose}
              className="flex-1 border border-gray-300 py-3 font-sans text-xs uppercase tracking-widest hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};