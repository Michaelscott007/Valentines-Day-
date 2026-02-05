import React, { useEffect, useState } from 'react';
import { MEDIA, MONSTER_DIALOGUES } from '../constants';

interface MonsterOverlayProps {
  isVisible: boolean;
  attemptCount: number;
  onRetry: () => void;
}

const MonsterOverlay: React.FC<MonsterOverlayProps> = ({ isVisible, attemptCount, onRetry }) => {
  const [text, setText] = useState("");
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (isVisible) {
      // Pick a dialogue based on attempts or random
      const dialogueIndex = (attemptCount - 1) % MONSTER_DIALOGUES.length;
      setText(MONSTER_DIALOGUES[dialogueIndex]);
      setDisplayedText("");
      setIsTyping(true);
    }
  }, [isVisible, attemptCount]);

  useEffect(() => {
    if (isTyping && text) {
      if (displayedText.length < text.length) {
        const timeout = setTimeout(() => {
          setDisplayedText(text.slice(0, displayedText.length + 1));
        }, 50); // Typewriter speed
        return () => clearTimeout(timeout);
      } else {
        setIsTyping(false);
      }
    }
  }, [displayedText, isTyping, text]);

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-black/90 text-white animate-in fade-in duration-300">
      {/* Broken Glass Effect Overlay */}
      <div className="absolute inset-0 glass-shatter pointer-events-none" />

      <div className="relative z-10 flex flex-col items-center max-w-md p-6 text-center">
        <div className="w-48 h-48 mb-8 relative rounded-full overflow-hidden border-4 border-red-600 shadow-[0_0_30px_rgba(255,0,0,0.6)] animate-pulse-fast bg-black">
          <img 
            src={MEDIA.cats.monster} 
            alt="Monster Cat" 
            className="w-full h-full object-cover scale-150 grayscale contrast-125 brightness-75"
          />
        </div>

        <div className="font-retro text-2xl md:text-4xl text-red-500 mb-8 min-h-[3em]">
          {displayedText}
          <span className="animate-typewriter border-r-4 border-red-500 ml-1">&nbsp;</span>
        </div>

        <button 
          onClick={onRetry}
          className="px-8 py-3 bg-red-800 hover:bg-red-700 text-white font-retro text-xl tracking-widest uppercase border border-red-500 shadow-[0_0_15px_red] transition-all transform hover:scale-105 active:scale-95"
        >
          Try Again
        </button>
      </div>
    </div>
  );
};

export default MonsterOverlay;