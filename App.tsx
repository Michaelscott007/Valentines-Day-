import React, { useState, useRef, useEffect, useCallback } from 'react';
import FloatingBackground from './components/FloatingBackground';
import MonsterOverlay from './components/MonsterOverlay';
import Celebration from './components/Celebration';
import { PARTNER_NAME, MEDIA } from './constants';
import { GameState, Position } from './types';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('IDLE');
  const [noCount, setNoCount] = useState(0);
  const [noButtonPos, setNoButtonPos] = useState<Position>({ x: 0, y: 0 });
  const [isNoButtonAbsolute, setIsNoButtonAbsolute] = useState(false);
  const noButtonRef = useRef<HTMLButtonElement>(null);
  
  // Audio Refs
  const giggleAudio = useRef<HTMLAudioElement | null>(null);
  const shatterAudio = useRef<HTMLAudioElement | null>(null);
  const bgmAudio = useRef<HTMLAudioElement | null>(null);
  const clickAudio = useRef<HTMLAudioElement | null>(null);
  const runAudio = useRef<HTMLAudioElement | null>(null);
  const catPartyAudio = useRef<HTMLAudioElement | null>(null); // Success/Celebration sound
  const villainAudio = useRef<HTMLAudioElement | null>(null); // Villain sound for NO click

  useEffect(() => {
    // Initialize audio assets
    giggleAudio.current = new Audio(MEDIA.sounds.giggle);
    shatterAudio.current = new Audio(MEDIA.sounds.shatter);
    clickAudio.current = new Audio(MEDIA.sounds.click);
    runAudio.current = new Audio(MEDIA.sounds.run);
    catPartyAudio.current = new Audio(MEDIA.sounds.catParty);
    villainAudio.current = new Audio(MEDIA.sounds.villain);
    
    // Background music setup
    bgmAudio.current = new Audio(MEDIA.sounds.bgm);
    bgmAudio.current.loop = true; // Loop the celebration music
    bgmAudio.current.volume = 0.5; // Lower volume slightly so it's not overwhelming
    
    // Preload sounds for smoother playback
    [giggleAudio, shatterAudio, clickAudio, runAudio, bgmAudio, catPartyAudio, villainAudio].forEach(ref => {
      if (ref.current) ref.current.load();
    });
  }, []);

  const playSound = (audioRef: React.MutableRefObject<HTMLAudioElement | null>) => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => console.log("Audio play failed (interaction needed):", e));
    }
  };

  const moveNoButton = useCallback(() => {
    if (!noButtonRef.current) return;
    
    // Switch to absolute positioning on first interaction
    if (!isNoButtonAbsolute) setIsNoButtonAbsolute(true);

    const buttonWidth = noButtonRef.current.offsetWidth;
    const buttonHeight = noButtonRef.current.offsetHeight;
    
    // Calculate available screen space (minus margins)
    const maxX = window.innerWidth - buttonWidth - 20;
    const maxY = window.innerHeight - buttonHeight - 20;
    
    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    setNoButtonPos({ x: Math.max(10, newX), y: Math.max(10, newY) });
  }, [isNoButtonAbsolute]);

  const handleNoInteraction = () => {
    // Play the swooshing sound on hover/touch interactions
    // This adds audio feedback even if the button decides not to move
    playSound(runAudio);

    // 60% chance to move, 40% chance to stay (to allow clicking for the monster Easter egg)
    if (Math.random() > 0.4) {
      moveNoButton();
    }
  };

  const handleNoClick = () => {
    // 1. Play generic click
    playSound(clickAudio);

    // 2. Play Villain Sound immediately for the monster reveal
    playSound(villainAudio);

    // 3. Play Shatter sound slightly after for the screen break effect
    setTimeout(() => {
      playSound(shatterAudio);
    }, 100);
    
    // Trigger screen shake via class
    document.body.classList.add('animate-shake');
    setTimeout(() => document.body.classList.remove('animate-shake'), 500);

    setNoCount(prev => prev + 1);
    setGameState('MONSTER');
  };

  const handleYesClick = () => {
    // 1. Play click sound
    playSound(clickAudio);

    // 2. Play distinct celebratory sound immediately (Fanfare/Success)
    // This happens before the giggle
    playSound(catPartyAudio);

    // 3. Play the mischievous giggle immediately after/simultaneously
    playSound(giggleAudio);

    // 4. Wait slightly for the giggle to be heard, then transition to celebration
    setTimeout(() => {
        // Start the upbeat celebration music
        if (bgmAudio.current) {
          bgmAudio.current.play().catch(e => console.log("BGM failed:", e));
        }
        setGameState('SUCCESS');
    }, 800); // 800ms delay to let the "hehehe" sink in before the music starts
  };

  const handleRetry = () => {
    playSound(clickAudio);
    setGameState('IDLE');
    moveNoButton(); // Move it immediately so it's not under the cursor
  };

  // Calculate YES button scale based on NO attempts
  // Starts at 1, adds 0.2 for every NO click/attempt
  const yesScale = 1 + (noCount * 0.3);

  return (
    <div className="relative w-full h-screen overflow-hidden font-sans selection:bg-pink-200">
      
      {/* Background Elements */}
      <FloatingBackground />

      {/* Main Content Card */}
      <div className={`relative z-10 flex flex-col items-center justify-center h-full transition-opacity duration-500 ${gameState !== 'IDLE' ? 'opacity-0 pointer-events-none' : 'opacity-100'}`}>
        
        {/* Main GIF */}
        <div className="mb-6 relative group">
          <div className="absolute -inset-1 bg-gradient-to-r from-pink-400 to-purple-400 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-1000 group-hover:duration-200 animate-tilt"></div>
          <img 
            src={MEDIA.cats.dancing} 
            alt="Cute Cat" 
            className="relative rounded-lg w-48 h-48 md:w-64 md:h-64 object-cover border-4 border-white shadow-xl pixelated"
          />
          {/* Decorative stickers */}
          <div className="absolute -top-6 -right-6 text-4xl animate-bounce">💖</div>
          <div className="absolute -bottom-4 -left-6 text-4xl animate-float-delayed">✨</div>
        </div>

        {/* Question */}
        <h1 className="font-heading text-xl md:text-3xl text-white drop-shadow-[0_4px_0_rgba(0,0,0,0.25)] text-center px-4 mb-12 leading-relaxed">
          Will you be my Valentine, <br/><span className="text-pink-600 bg-white/90 px-3 py-1 mt-2 rounded-lg inline-block transform -rotate-2">{PARTNER_NAME}?</span>
        </h1>

        {/* Buttons Container */}
        <div className="flex flex-row items-center justify-center gap-8 w-full max-w-2xl relative h-32">
          
          {/* YES Button */}
          <button
            onClick={handleYesClick}
            style={{ transform: `scale(${yesScale})` }}
            className="z-20 px-6 py-4 bg-gradient-to-tr from-green-400 to-emerald-500 hover:from-green-500 hover:to-emerald-600 text-white font-cute text-sm md:text-lg rounded-xl shadow-[0_4px_0_rgb(20,83,45)] transition-all duration-100 ease-spring whitespace-nowrap animate-pulse-fast border-2 border-white active:scale-95 active:shadow-none active:translate-y-1"
          >
            YES 💖
          </button>

          {/* NO Button */}
          <button
            ref={noButtonRef}
            onMouseEnter={handleNoInteraction}
            onTouchStart={handleNoInteraction}
            onClick={handleNoClick}
            style={
              isNoButtonAbsolute 
                ? { 
                    position: 'fixed', 
                    left: noButtonPos.x, 
                    top: noButtonPos.y,
                    transition: 'all 0.2s ease-out'
                  } 
                : {}
            }
            className="px-4 py-3 bg-gray-400 hover:bg-gray-500 text-white font-cute text-xs md:text-sm rounded-xl shadow-[0_4px_0_rgb(75,85,99)] transition-colors duration-200 border-2 border-white/50 active:scale-90 active:shadow-none active:translate-y-1"
          >
            {noCount === 0 ? "No" : "No..."}
          </button>

        </div>
      </div>

      {/* Monster Mode Overlay */}
      <MonsterOverlay 
        isVisible={gameState === 'MONSTER'} 
        attemptCount={noCount} 
        onRetry={handleRetry} 
      />

      {/* Success/Celebration Overlay */}
      {gameState === 'SUCCESS' && <Celebration />}

      {/* Preload Monster Image to prevent flicker */}
      <img src={MEDIA.cats.monster} className="hidden" alt="preload" />
    </div>
  );
};

export default App;