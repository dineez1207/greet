import React, { useEffect } from 'react';
import { GreetingType } from '../types';
import { detectGreetingType } from '../services/geminiService';
import { SUPPORTED_LANGUAGES } from '../constants';

interface GreetingFormProps {
  recipient: string;
  setRecipient: (val: string) => void;
  message: string;
  setMessage: (val: string) => void;
  type: GreetingType | null;
  setType: (val: GreetingType) => void;
  targetLanguage: string;
  setTargetLanguage: (val: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

export const GreetingForm: React.FC<GreetingFormProps> = ({
  recipient,
  setRecipient,
  message,
  setMessage,
  type,
  setType,
  targetLanguage,
  setTargetLanguage,
  onGenerate,
  isGenerating
}) => {

  // Debounce auto-detection
  useEffect(() => {
    const timer = setTimeout(async () => {
      if (message.length > 5 && !type) {
         const detected = await detectGreetingType(message);
         if (detected !== GreetingType.OTHERS) {
           setType(detected);
         }
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [message, type, setType]);

  return (
    <div className="w-full max-w-xl mx-auto space-y-8 font-serif">
      <div className="flex flex-col gap-2">
        <label className="uppercase tracking-widest text-xs font-sans text-gray-500 font-bold">To</label>
        <input
          type="text"
          placeholder="Email or WhatsApp Number"
          value={recipient}
          onChange={(e) => setRecipient(e.target.value)}
          className="bg-transparent border-b border-gray-300 py-2 text-xl text-user-green placeholder-gray-300 focus:outline-none focus:border-user-green transition-colors font-serif"
        />
      </div>

      <div className="flex flex-col gap-2">
        <label className="uppercase tracking-widest text-xs font-sans text-gray-500 font-bold">Message</label>
        <textarea
          placeholder="Write your heartfelt message here..."
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={4}
          className="bg-user-green-light/30 p-4 rounded-sm text-user-green text-lg placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-user-green/50 transition-all resize-none font-serif leading-relaxed"
        />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="flex flex-col gap-2">
          <label className="uppercase tracking-widest text-xs font-sans text-gray-500 font-bold">Occasion</label>
          <select
            value={type || ''}
            onChange={(e) => setType(e.target.value as GreetingType)}
            className="bg-transparent border-b border-gray-300 py-2 text-lg text-user-green focus:outline-none focus:border-user-green transition-colors font-serif cursor-pointer"
          >
            <option value="" disabled>Auto-detecting...</option>
            {Object.values(GreetingType).filter(t => t !== GreetingType.DETECTING).map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div className="flex flex-col gap-2">
          <label className="uppercase tracking-widest text-xs font-sans text-gray-500 font-bold">Translation</label>
          <select
            value={targetLanguage}
            onChange={(e) => setTargetLanguage(e.target.value)}
            className="bg-transparent border-b border-gray-300 py-2 text-lg text-user-green focus:outline-none focus:border-user-green transition-colors font-serif cursor-pointer"
          >
            {SUPPORTED_LANGUAGES.map((lang) => (
              <option key={lang} value={lang}>{lang}</option>
            ))}
          </select>
        </div>
      </div>

      <button
        onClick={onGenerate}
        disabled={isGenerating || !message}
        className={`w-full py-4 text-center font-sans uppercase tracking-[0.2em] text-sm font-bold border border-black transition-all
          ${isGenerating ? 'bg-gray-100 text-gray-400 cursor-not-allowed' : 'hover:bg-user-green hover:text-white hover:border-user-green active:scale-[0.99]'}
        `}
      >
        {isGenerating ? 'Drafting...' : 'Generate Greeting'}
      </button>
    </div>
  );
};