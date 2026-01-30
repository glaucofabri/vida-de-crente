
import React, { useRef, useState } from 'react';
import { CardData } from '../types';
import { adjustGender } from '../logic/textUtils';

interface CardProps {
  data: CardData;
  sex: 'M' | 'F';
  onChoice: (choice: 'a' | 'b') => void;
  onPreview: (side: 'left' | 'right' | null) => void;
  levelAccent: string;
}

const Card: React.FC<CardProps> = ({ data, sex, onChoice, onPreview, levelAccent }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [currentX, setCurrentX] = useState(0);
  const [decision, setDecision] = useState<'a' | 'b' | null>(null);

  const handleStart = (e: React.TouchEvent | React.MouseEvent) => {
    if (decision) return;
    setIsDragging(true);
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    setStartX(clientX);
  };

  const handleMove = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDragging || decision) return;
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const deltaX = clientX - startX;
    setCurrentX(deltaX);

    if (cardRef.current) {
      cardRef.current.style.transform = `translateX(${deltaX}px) rotate(${deltaX * 0.05}deg)`;
    }

    if (deltaX > 50) onPreview('right');
    else if (deltaX < -50) onPreview('left');
    else onPreview(null);
  };

  const handleEnd = () => {
    if (!isDragging || decision) return;
    setIsDragging(false);
    const threshold = 80; // Slightly easier to trigger

    if (currentX > threshold) {
      confirmChoice('b');
    } else if (currentX < -threshold) {
      confirmChoice('a');
    } else {
      // Reset
      if (cardRef.current) {
        cardRef.current.style.transform = 'translate(0, 0) rotate(0)';
      }
      onPreview(null);
    }
    setCurrentX(0);
  };

  const confirmChoice = (choice: 'a' | 'b') => {
      setDecision(choice);
      onPreview(null); // Clear HUD preview
      
      // Visual feedback delay before actual state update
      setTimeout(() => {
          onChoice(choice);
          setDecision(null); // Reset for next card (though component might remount)
          if (cardRef.current) {
            cardRef.current.style.transform = 'translate(0, 0) rotate(0)';
          }
      }, 400);
  };

  const isCrisis = !!data.isCrisis;
  const adjustedText = adjustGender(data.text, sex);

  // Conditional styles based on isCrisis
  const bgColorClass = isCrisis ? 'bg-red-600' : 'bg-white';
  const textColorClass = isCrisis ? 'text-white' : 'text-slate-800';
  const buttonTextClass = isCrisis ? 'text-white/90' : 'text-slate-500';

  // Dynamic feedback classes
  const feedbackOverlayClass = decision === 'a' 
    ? 'bg-blue-500/20' 
    : decision === 'b' 
        ? 'bg-green-500/20' 
        : 'bg-transparent';
        
  const shakeClass = decision ? 'animate-[shake_0.4s_ease-in-out]' : '';

  return (
    <div className="relative w-full max-w-sm aspect-[3/4] perspective-1000 mx-auto mt-4 flex flex-col">
      {/* Primary Action Indicator */}
      <div className={`text-center mb-4 transition-all duration-300 ${isDragging ? 'opacity-100 scale-110' : 'opacity-70'}`}>
         <div className="text-xs font-black tracking-[0.2em] text-white/80 animate-pulse uppercase">
            &darr; Deslize para Decidir &darr;
         </div>
      </div>

      <div
        ref={cardRef}
        className={`w-full h-full ${bgColorClass} rounded-3xl p-6 flex flex-col items-center justify-between shadow-2xl relative select-none touch-none overflow-hidden ${!isDragging && !decision ? 'transition-all duration-300' : ''} ${isCrisis ? 'border-4 border-red-500 animate-pulse-border' : ''} ${shakeClass}`}
        onTouchStart={handleStart}
        onTouchMove={handleMove}
        onTouchEnd={handleEnd}
        onMouseDown={handleStart}
        onMouseMove={handleMove}
        onMouseUp={handleEnd}
        onMouseLeave={handleEnd}
        style={{
            borderColor: !isCrisis && !decision ? levelAccent : undefined,
            borderWidth: !isCrisis && !decision ? '4px' : undefined
        }}
      >
        {/* Feedback Overlay */}
        <div className={`absolute inset-0 pointer-events-none transition-colors duration-200 z-10 ${feedbackOverlayClass}`} />

        {/* Top Emoji */}
        <div className="flex-1 flex flex-col items-center justify-center pt-4">
            <div className="text-7xl mb-6 drop-shadow-md transform transition-transform hover:scale-110 duration-300">
                {data.emoji}
            </div>
            <p className={`text-lg font-bold text-center leading-relaxed font-sans ${textColorClass}`}>
                {adjustedText}
            </p>
        </div>

        {/* Legend / Buttons */}
        <div className="w-full grid grid-cols-2 gap-4 mt-auto z-20">
             <div 
                onClick={() => !decision && confirmChoice('a')}
                className={`flex items-center justify-start text-[10px] font-bold ${buttonTextClass} uppercase tracking-wider cursor-pointer transition-transform active:scale-95 p-2 rounded-lg hover:bg-slate-50/10 ${decision === 'a' ? 'scale-110 text-blue-600' : ''}`}
             >
                <span className="mr-1 text-base">🕊️</span>
                <span className="mr-1 text-lg">←</span>
                {data.a.label}
             </div>
             <div 
                onClick={() => !decision && confirmChoice('b')}
                className={`flex items-center justify-end text-right text-[10px] font-bold ${buttonTextClass} uppercase tracking-wider cursor-pointer transition-transform active:scale-95 p-2 rounded-lg hover:bg-slate-50/10 ${decision === 'b' ? 'scale-110 text-green-600' : ''}`}
             >
                {data.b.label}
                <span className="ml-1 text-lg">→</span>
                <span className="ml-1 text-base">🔥</span>
             </div>
        </div>
        
        {/* Decorative pattern overlay */}
        <div className="absolute inset-0 rounded-3xl opacity-10 pointer-events-none" 
             style={{ backgroundImage: 'radial-gradient(circle, #000 1px, transparent 1px)', backgroundSize: '20px 20px' }}>
        </div>
      </div>
      
      {/* CSS for Shake Animation */}
      <style>{`
        @keyframes shake {
          0%, 100% { transform: translateX(0); }
          25% { transform: translateX(-5px) rotate(-5deg); }
          75% { transform: translateX(5px) rotate(5deg); }
        }
      `}</style>
    </div>
  );
};

export default Card;
