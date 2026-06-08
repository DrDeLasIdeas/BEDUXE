import React from 'react';
import { Variety } from '../types';

export default function BottleVisual({ variety, size = 'md' }: { variety: Variety; size?: 'sm' | 'md' | 'lg' }) {
  const heightClass = size === 'sm' ? 'h-72' : size === 'lg' ? 'h-[500px]' : 'h-96';
  const widthClass = size === 'sm' ? 'w-24' : size === 'lg' ? 'w-48' : 'w-32';

  return (
    <div className={`relative flex items-center justify-center select-none ${heightClass} ${widthClass} transition-transform duration-500 hover:scale-105`}>
      {/* Glass Bottle Body Silhouette Container */}
      <div className="absolute inset-0 flex flex-col items-center">
        {/* Cork top */}
        <div className="w-1/4 h-8 bg-amber-800 rounded-b-md shadow-inner border border-amber-950/20 z-20 flex flex-col justify-end">
          <div className="w-full h-1 bg-amber-900 rounded-b-md" />
        </div>
        
        {/* Glass Neck */}
        <div className="w-1/3 h-16 bg-gradient-to-r from-white/20 via-white/40 to-white/10 border-x border-t border-white/30 rounded-t-lg z-15 backdrop-blur-[1px] relative flex justify-center">
          <div className="absolute top-0 w-full h-3 bg-gradient-to-r from-transparent via-white/50 to-transparent" />
          <div className="w-2/3 h-full bg-emerald-900/15" />
        </div>
        
        {/* Broad Glass Shoulders, reflecting exquisite premium contours */}
        <div className="w-3/4 h-8 bg-gradient-to-r from-white/20 via-white/35 to-white/10 rounded-t-3xl border-x border-white/20 z-10" />

        {/* Crystalline Liquid Cylindrical Tube body */}
        <div className="w-full flex-1 bg-gradient-to-r from-white/10 via-white/25 to-white/5 border-x border-b border-white/30 rounded-b-[2rem] shadow-2xl relative flex items-center justify-center overflow-hidden">
          {/* Subtle light reflections */}
          <div className="absolute top-0 left-2 w-2 h-full bg-gradient-to-r from-white/20 to-transparent" />
          <div className="absolute top-0 right-3 w-1 h-full bg-gradient-to-l from-white/15 to-transparent" />
          <div className="absolute bottom-4 left-0 right-0 h-10 bg-gradient-to-t from-white/20 to-transparent rounded-b-3xl" />
          
          {/* Crystalline Mezcal slightly textured background refraction */}
          <div className="absolute inset-0.5 bg-gradient-to-b from-transparent via-emerald-500/[0.02] to-amber-500/[0.02] rounded-b-[1.9rem]" />

          {/* ==========================================
              THE BEDUXE HIGH-FIDELITY REPLICATED LABEL
             ========================================== */}
          <div className="w-[88%] h-[85%] bg-[#F9F0DF] border-2 border-double border-agave p-1 relative flex flex-col justify-between text-agave overflow-hidden shadow-lg shadow-black/15">
            {/* Corner ornamental stepped notches */}
            <div className="absolute top-0 left-0 w-1.5 h-1.5 border-b border-r border-agave" />
            <div className="absolute top-0 right-0 w-1.5 h-1.5 border-b border-l border-agave" />
            <div className="absolute bottom-0 left-0 w-1.5 h-1.5 border-t border-r border-agave" />
            <div className="absolute bottom-0 right-0 w-1.5 h-1.5 border-t border-l border-agave" />
            
            {/* Top brand emblem & micro annotations */}
            <div className="flex flex-col items-center pt-0.5 relative z-10">
              {/* Ultra mini emblem */}
              <svg className="w-4 h-4 fill-agave mb-0.5" viewBox="0 0 100 80">
                <path d="M50 5 L54 30 L46 30 Z" />
                <path d="M50 5 Q42 22 35 25 Q44 27 48 30 Z" />
                <path d="M50 5 Q58 22 65 25 Q56 27 52 30 Z" />
                <path d="M35 36 H65 V39 H35 Z" />
              </svg>
              <div className="flex justify-between w-full text-[6px] tracking-tight font-sans font-semibold px-2 border-t border-agave/30 pt-0.5">
                <span>NET. CONT. 500ml</span>
                <span>45% ALC. VOL.</span>
              </div>
            </div>

            {/* STACKED VERTICAL LOGO "BEDUXE" */}
            <div className="flex-1 flex flex-col justify-center items-center py-1">
              <div className="font-serif text-[18px] sm:text-[20px] font-black tracking-[0.25em] leading-none flex flex-col items-center justify-center uppercase scale-y-[1.1] text-agave w-full text-center">
                <span>B</span>
                <span>E</span>
                <span>D</span>
                <span>U</span>
                <span>X</span>
                <span>E</span>
              </div>
              <div className="text-[7px] tracking-[0.43em] uppercase leading-none font-serif text-center mt-1 scale-x-90 font-bold border-t border-b border-agave/40 py-[1px] w-4/5">
                Mezcal
              </div>
              <div className="text-[5px] tracking-widest uppercase font-mono text-center text-agave/60 mt-0.5">
                ESTD. 2025
              </div>
            </div>

            {/* Variety Dark Agave Colored Badge at the bottom */}
            <div className="relative z-10">
              {/* Origin banner block */}
              <div className="text-[5px] tracking-tight text-center border-t border-agave/30 pt-0.5 font-sans leading-tight">
                <p className="font-bold">HECHO EN MÉXICO</p>
                <p className="text-agave/70">MADURACIÓN JOVEN</p>
              </div>

              {/* Colorful ribbon matching variety */}
              <div className="mt-1 bg-agave text-arena py-0.5 px-1 truncate text-center font-serif text-[7px] uppercase font-bold tracking-[0.18em]">
                {variety.name}
              </div>

              {/* Botton scientific declaration */}
              <div className="text-[4.5px] scale-90 leading-tight tracking-wider text-center mt-0.5 font-mono text-agave/80 truncate">
                {variety.scientificName}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
