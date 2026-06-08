import React from 'react';

export default function BrandEmblem({ className = 'text-agave' }: { className?: string }) {
  return (
    <div className={`flex flex-col items-center justify-center ${className}`}>
      {/* Handcrafted vector representation of the Zapotec-inspired agave logo */}
      <svg className="w-14 h-14" viewBox="0 0 100 80" fill="currentColor">
        {/* Agave spikes */}
        <path d="M50 5 L53 32 L47 32 Z" />
        <path d="M50 5 Q43 24 35 27 Q44 29 48 32 Z" />
        <path d="M50 5 Q57 24 65 27 Q56 29 52 32 Z" />
        <path d="M50 5 Q35 18 20 23 Q35 25 45 30 Z" />
        <path d="M50 5 Q65 18 80 23 Q65 25 55 30 Z" />
        
        {/* Decore stepped lines inspired by prehispanic art of Mitla */}
        <path d="M35 38 H65 V42 H35 Z" opacity="0.9" />
        <path d="M40 46 H60 V50 H40 Z" opacity="0.9" stroke="currentColor" strokeWidth="0.5" />
        <path d="M45 54 H55 V58 H45 Z" opacity="0.9" />
        
        {/* Waves representing spring water / soil birth */}
        <path d="M25 64 Q50 58 75 64 L75 66 Q50 60 25 66 Z" />
        <path d="M30 71 Q50 66 70 71 L70 73 Q50 68 30 73 Z" />
      </svg>
    </div>
  );
}
