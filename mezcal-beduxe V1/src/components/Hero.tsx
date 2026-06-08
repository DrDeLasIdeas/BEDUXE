import React from 'react';
import { motion } from 'motion/react';
import { ChevronRight } from 'lucide-react';
import BrandEmblem from './BrandEmblem';

export default function Hero() {
  return (
    <header 
      id="hero"
      className="relative min-h-screen bg-[#11160d] flex items-center justify-center overflow-hidden pt-16"
    >
      {/* Background layer with dark premium overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="/src/assets/images/horno_tierra_hero_1780951205260.png" 
          alt="Horno de Foso Tradicional en San Lorenzo Jilotepequillo" 
          className="w-full h-full object-cover opacity-45 object-center mix-blend-luminosity scale-105" 
          referrerPolicy="no-referrer"
        />
        {/* Dark luxury gradients to clip bottom edge smoothly */}
        <div className="absolute inset-0 bg-gradient-to-t from-[#F9F0DF] via-transparent to-black/70" />
        <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#F9F0DF] to-transparent" />
      </div>

      {/* Hero content box bounded */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 text-center text-arena mt-12 flex flex-col items-center">
        
        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-6"
        >
          <BrandEmblem className="text-arena animate-pulse" />
        </motion.div>

        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="font-serif text-3xl sm:text-5xl md:text-7xl font-extrabold tracking-[0.25em] uppercase text-arena leading-tight drop-shadow-lg"
        >
          BEDUXE
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-serif text-sm sm:text-lg md:text-xl tracking-widest text-[#F9F0DF]/90 font-medium max-w-xl uppercase mt-4 mb-2"
        >
          El misticismo de Oaxaca embotellado
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 1 }}
          className="h-[2px] w-24 bg-gold-accent my-6"
        />

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-xs sm:text-sm tracking-[0.15em] text-[#F9F0DF]/70 max-w-lg mb-10 font-light leading-relaxed"
        >
          Mezcal artesanal hecho con el alma de la tierra en la Sierra Sur. Un tributo líquido al término ancestral zapoteco: <span className="font-semibold italic text-gold-accent">"Lo que nace"</span>.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex flex-col sm:flex-row gap-5"
        >
          <a 
            href="#catalogo" 
            className="bg-gold-accent text-arena font-serif tracking-[0.25em] text-[11px] sm:text-xs uppercase px-10 py-5 rounded-md hover:bg-amber-700 transition-all duration-300 shadow-xl font-bold hover:scale-105 active:scale-95 flex items-center justify-center gap-2"
          >
            Explorar Variedades <ChevronRight className="w-4 h-4" />
          </a>
          <a 
            href="#historia" 
            className="border border-arena/30 hover:border-arena/80 text-arena font-serif tracking-[0.25em] text-[11px] sm:text-xs uppercase px-10 py-5 rounded-md transition-all duration-300 hover:bg-white/5 bg-black/10 backdrop-blur-[2px]"
          >
            Conocer Origen
          </a>
        </motion.div>
      </div>

      {/* Cinematic infinite floating indicators on bottom bar */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center">
        <span className="text-[9px] tracking-[0.3em] uppercase text-agave/60 mb-2 font-mono">Deslizar para descubrir</span>
        <div className="w-5 h-8 border-2 border-agave/40 rounded-full p-1">
          <div className="w-1.5 h-1.5 bg-agave rounded-full mx-auto animate-bounce" />
        </div>
      </div>
    </header>
  );
}
