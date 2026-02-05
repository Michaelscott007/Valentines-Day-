import React, { useEffect } from 'react';
import { MEDIA } from '../constants';

const Celebration: React.FC = () => {
  
  useEffect(() => {
    // Infinite Confetti Logic
    const createParticle = () => {
      const emojis = ['❤️', '✨', '🌸', '💖', '🎉', '😻', '💝', '🍬', '🐼', '🍊'];
      const particle = document.createElement('div');
      particle.innerText = emojis[Math.floor(Math.random() * emojis.length)];
      
      // Random positioning
      particle.style.position = 'fixed';
      particle.style.left = Math.random() * 100 + 'vw';
      particle.style.top = '-5vh';
      
      // Random size
      particle.style.fontSize = Math.random() * 2 + 1 + 'rem';
      
      // Non-interactive
      particle.style.pointerEvents = 'none';
      particle.style.zIndex = '100';
      
      // Random fall speed and rotation
      const duration = Math.random() * 2 + 2; // 2 to 4 seconds
      particle.style.transition = `transform ${duration}s linear, top ${duration}s linear`;
      
      document.body.appendChild(particle);

      // Trigger animation frame next tick
      requestAnimationFrame(() => {
        // Fall down + rotate + slight horizontal drift
        particle.style.transform = `rotate(${Math.random() * 360}deg) translateX(${Math.random() * 100 - 50}px)`;
        particle.style.top = '105vh';
      });

      // Cleanup after animation
      setTimeout(() => {
        particle.remove();
      }, duration * 1000);
    };

    // Intense spawn rate: 2 particles every 30ms
    const interval = setInterval(() => {
      createParticle();
      createParticle();
    }, 30);

    return () => clearInterval(interval);
  }, []);

  return (
    // Replaced opaque background with a transparent/blur backdrop so the Sky BG shows through
    <div className="fixed inset-0 z-40 bg-white/30 backdrop-blur-sm overflow-y-auto flex flex-col items-center animate-in fade-in duration-1000">
      <div className="text-center mt-12 mb-8 animate-bounce z-50 relative px-4">
        <h1 className="font-cute text-4xl md:text-8xl text-pink-600 drop-shadow-[4px_4px_0_#FFF] mb-4">YAYYYYY! 💖</h1>
        <p className="font-heading text-xl md:text-3xl text-pink-500 bg-white/90 inline-block px-4 py-2 rounded-lg border-2 border-pink-300 shadow-lg">
          Hehehehehehehe love you too!
        </p>
      </div>

      {/* Chaos Grid of GIFs - Now with more Pandas and Capybaras! */}
      <div className="w-full max-w-6xl p-4 grid grid-cols-2 md:grid-cols-4 gap-4 pb-20">
        
        {/* Row 1 */}
        <div className="animate-float aspect-square">
            <img src={MEDIA.cats.happy} className="w-full h-full object-cover rounded-xl border-4 border-white shadow-lg" alt="happy" />
        </div>
        {/* PANDA */}
        <div className="animate-float-delayed aspect-square">
            <img src={MEDIA.others.panda} className="w-full h-full object-cover rounded-xl border-4 border-white shadow-lg" alt="panda" />
        </div>
        <div className="animate-spin-slow aspect-square">
             <img src={MEDIA.cats.dancing} className="w-full h-full object-cover rounded-xl border-4 border-white shadow-lg" alt="dancing" />
        </div>
        {/* CAPYBARA */}
        <div className="animate-pulse-fast aspect-square">
            <img src={MEDIA.others.capybara} className="w-full h-full object-cover rounded-xl border-4 border-white shadow-lg" alt="capy" />
        </div>

        {/* Row 2 */}
        <div className="animate-bounce aspect-square">
            <img src={MEDIA.cats.celebration} className="w-full h-full object-cover rounded-xl border-4 border-white shadow-lg" alt="celeb" />
        </div>
        {/* EXTRA PANDA */}
        <div className="animate-float aspect-square">
            <img src={MEDIA.others.panda} className="w-full h-full object-cover rounded-xl border-4 border-white shadow-lg scale-x-[-1]" alt="panda-flip" />
        </div>
        <div className="animate-shake aspect-square">
            <img src={MEDIA.cats.happy} className="w-full h-full object-cover rounded-xl border-4 border-white shadow-lg scale-x-[-1]" alt="happy-flip" />
        </div>
        {/* EXTRA CAPYBARA */}
        <div className="animate-float-delayed aspect-square">
             <img src={MEDIA.others.capybara} className="w-full h-full object-cover rounded-xl border-4 border-white shadow-lg scale-x-[-1]" alt="capy-flip" />
        </div>

        {/* Row 3 - More Chaos */}
        {/* MORE PANDAS */}
        <div className="animate-spin-slow aspect-square md:block hidden">
            <img src={MEDIA.others.panda} className="w-full h-full object-cover rounded-xl border-4 border-white shadow-lg" alt="panda-more" />
        </div>
        <div className="animate-pulse aspect-square">
            <img src={MEDIA.cats.blushing} className="w-full h-full object-cover rounded-xl border-4 border-white shadow-lg scale-x-[-1]" alt="blush-flip" />
        </div>
        {/* MORE CAPYBARAS */}
        <div className="animate-float aspect-square">
             <img src={MEDIA.others.capybara} className="w-full h-full object-cover rounded-xl border-4 border-white shadow-lg" alt="capy-more" />
        </div>
        <div className="animate-bounce aspect-square md:block hidden">
            <img src={MEDIA.others.panda} className="w-full h-full object-cover rounded-xl border-4 border-white shadow-lg scale-x-[-1]" alt="panda-flip-2" />
        </div>
      </div>
    </div>
  );
};

export default Celebration;