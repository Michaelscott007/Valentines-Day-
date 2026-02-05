import React, { useEffect, useState } from 'react';
import { FLOATING_ITEMS, MEDIA } from '../constants';
import { FloatingElement } from '../types';

const FloatingBackground: React.FC = () => {
  const [elements, setElements] = useState<FloatingElement[]>([]);

  useEffect(() => {
    // Generate random floating background elements
    const newElements = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      content: FLOATING_ITEMS[Math.floor(Math.random() * FLOATING_ITEMS.length)],
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 2 + 1, // rem
      speed: Math.random() * 10 + 5, // duration in seconds
      delay: Math.random() * 5,
    }));
    setElements(newElements);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0 bg-sky-300">
      {/* Anime Sky Background Image - Full Opacity */}
      <div className="absolute inset-0">
        <img 
          src={MEDIA.background} 
          alt="Anime Sky" 
          className="w-full h-full object-cover"
        />
        {/* Subtle gradient to blend the bottom but keep image visible */}
        <div className="absolute inset-0 bg-gradient-to-t from-white/20 to-transparent"></div>
      </div>
      
      {/* Sun/Light Glare - Made subtler so it doesn't wash out the image */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-white rounded-full blur-[80px] opacity-30" />
      
      {/* Floating Particles */}
      {elements.map((el) => (
        <div
          key={el.id}
          className="absolute animate-float opacity-80 drop-shadow-md"
          style={{
            left: `${el.left}%`,
            top: `${el.top}%`,
            fontSize: `${el.size}rem`,
            animationDuration: `${el.speed}s`,
            animationDelay: `${el.delay}s`,
          }}
        >
          {el.content}
        </div>
      ))}
      
      {/* Clouds at bottom */}
      <div className="absolute bottom-0 w-full h-32 bg-gradient-to-t from-white/60 to-transparent blur-xl" />
    </div>
  );
};

export default FloatingBackground;