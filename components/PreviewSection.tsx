import React from 'react';

interface PreviewSectionProps {
  imageUrl: string | null;
  loading: boolean;
}

export const PreviewSection: React.FC<PreviewSectionProps> = ({ imageUrl, loading }) => {
  if (loading) {
    return (
      <div className="mt-12 w-full aspect-square md:aspect-[4/3] max-w-2xl mx-auto border border-dashed border-gray-300 flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin text-4xl mb-4">❋</div>
          <p className="font-serif italic text-gray-400">The ink is drying...</p>
        </div>
      </div>
    );
  }

  if (!imageUrl) {
    return (
      <div className="mt-12 w-full aspect-square md:aspect-[4/3] max-w-2xl mx-auto border border-gray-200 flex items-center justify-center bg-white/50 backdrop-blur-sm">
        <p className="font-serif text-gray-300 italic text-xl">Your masterpiece awaits.</p>
      </div>
    );
  }

  return (
    <div className="mt-12 w-full max-w-2xl mx-auto group perspective-1000">
      <div className="relative shadow-xl border-8 border-white bg-white transform transition-transform duration-700 hover:rotate-1">
        <img 
          src={imageUrl} 
          alt="Generated Greeting" 
          className="w-full h-auto object-cover opacity-95 hover:opacity-100 transition-opacity"
        />
        <div className="absolute bottom-2 right-2 text-[10px] text-white/80 font-sans opacity-70">
          Generated using Srargly Greetings
        </div>
      </div>
    </div>
  );
};