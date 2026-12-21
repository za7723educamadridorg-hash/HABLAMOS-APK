import React, { useState, useEffect } from 'react';
import { Sparkles, RefreshCw } from 'lucide-react';

interface SplashScreenProps {
  onFinish?: () => void;
}

export default function SplashScreen({ onFinish }: SplashScreenProps) {
  const [isLoaded, setIsLoaded] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    // Check reduced motion accessibility preference
    if (typeof window !== 'undefined' && window.matchMedia) {
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      setReducedMotion(mediaQuery.matches);
    }

    // Background initialization / quick readiness timer (2.2s cinematic experience)
    const timer = setTimeout(() => {
      setIsLoaded(true);
      setTimeout(() => {
        if (onFinish) onFinish();
      }, 400);
    }, 2200);

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div
      onClick={onFinish}
      role="banner"
      className="fixed inset-0 z-[99999] bg-[#062D24] flex flex-col items-center justify-between p-6 select-none cursor-pointer overflow-hidden text-[#FAF7F0]"
      style={{
        backgroundImage: 'radial-gradient(circle at 50% 30%, rgba(212, 175, 55, 0.18), #061814 80%)'
      }}
    >
      {/* Background Subtle Golden Particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-1/4 left-1/4 w-72 h-72 bg-[#D4AF37]/10 rounded-full blur-3xl animate-pulse" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-[#ECC86A]/5 rounded-full blur-3xl animate-pulse" />
      </div>

      {/* Top Header Spacing */}
      <div className="pt-8 relative z-10 text-center">
        <span className="text-[11px] font-cinzel tracking-[0.25em] text-[#D4AF37] uppercase font-semibold">
          Real Academia de Español
        </span>
      </div>

      {/* Center Cinematic Emblem & App Icon */}
      <div className="flex flex-col items-center justify-center space-y-6 relative z-10 my-auto">
        <div className="relative flex items-center justify-center">
          {/* Rotating Outer Golden Ring */}
          <div
            className={`absolute w-36 h-36 sm:w-44 sm:h-44 rounded-full border-2 border-dashed border-[#D4AF37]/60 pointer-events-none ${
              reducedMotion ? '' : 'animate-[spin_12s_linear_infinite]'
            }`}
          />

          {/* Subtle Golden Ambient Glow */}
          <div className="absolute w-28 h-28 sm:w-36 sm:h-36 bg-[#D4AF37]/25 rounded-full blur-xl pointer-events-none" />

          {/* Official HABLAMOS Application Icon with slow rotation */}
          <div
            className={`relative w-28 h-28 sm:w-36 sm:h-36 rounded-full overflow-hidden border-2 border-[#D4AF37] shadow-[0_0_35px_rgba(212,175,55,0.4)] bg-[#051916] ${
              reducedMotion ? '' : 'animate-[spin_8s_linear_infinite]'
            }`}
          >
            <img
              src="/assets/aistudio/HABLAMOS_app_icon_512_2206b09d.png"
              alt="HABLAMOS App Icon"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Branding Typography */}
        <div className="text-center space-y-2 mt-4">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-[#D4AF37] font-cinzel tracking-[0.15em] drop-shadow-md">
            HABLAMOS 2027
          </h1>
          <p className="text-xs sm:text-sm font-semibold text-[#ECC86A] font-arabic tracking-wide">
            TU VIAJE AL ESPAÑOL COMIENZA AQUÍ
          </p>
        </div>
      </div>

      {/* Loading Indicator & Status */}
      <div className="pb-10 relative z-10 flex flex-col items-center space-y-3">
        <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-[#051916]/80 border border-[#D4AF37]/30 shadow-lg">
          <RefreshCw className="w-4 h-4 text-[#D4AF37] animate-spin" />
          <span className="text-xs font-bold text-[#FAF7F0] font-arabic">
            Preparando tu experiencia...
          </span>
        </div>
        <span className="text-[10px] text-stone-400 font-mono">
          Toque en cualquier lugar para continuar
        </span>
      </div>
    </div>
  );
}
