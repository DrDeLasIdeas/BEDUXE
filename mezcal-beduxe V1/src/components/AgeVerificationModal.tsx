import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import BrandEmblem from './BrandEmblem';

interface AgeVerificationModalProps {
  isAgeVerified: boolean | null;
  onVerifyAge: (certified: boolean) => void;
}

export default function AgeVerificationModal({ isAgeVerified, onVerifyAge }: AgeVerificationModalProps) {
  return (
    <AnimatePresence>
      {isAgeVerified === false && (
        <motion.div 
          id="age-modal"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 bg-[#161616] z-[9999] flex flex-col justify-between items-center text-[#F9F0DF] p-6 text-center"
        >
          {/* Top margin balance */}
          <div />

          {/* Core Box */}
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="max-w-md w-full border border-[#48533C]/40 p-8 rounded-2xl bg-black/40 backdrop-blur-md shadow-2xl relative flex flex-col items-center"
          >
            {/* Mitla decorative corner brackets */}
            <div className="absolute top-4 left-4 w-6 h-6 border-t border-l border-gold-accent" />
            <div className="absolute top-4 right-4 w-6 h-6 border-t border-r border-gold-accent" />
            <div className="absolute bottom-4 left-4 w-6 h-6 border-b border-l border-gold-accent" />
            <div className="absolute bottom-4 right-4 w-6 h-6 border-b border-r border-gold-accent" />

            <BrandEmblem className="text-gold-accent mb-6" />

            <h1 className="font-serif text-3xl font-extrabold tracking-[0.25em] uppercase text-[#F9F0DF] mb-2 leading-tight">
              BEDUXE
            </h1>
            <p className="text-xs uppercase tracking-[0.3em] text-[#8B6B1E] mb-6 font-semibold">
              Mezcal Artesanal • Oaxaca
            </p>

            <div className="h-px bg-gradient-to-r from-transparent via-[#48533C] to-transparent w-full mb-8" />

            <p className="font-serif text-[18px] md:text-[20px] font-bold text-arena mb-4 uppercase tracking-widest">
              ¿Eres mayor de edad?
            </p>
            
            <p className="text-xs text-[#F9F0DF]/70 font-light mb-8 max-w-xs leading-relaxed">
              Para acceder a la herencia mística de San Lorenzo Jilotepequillo, debes certificar que cumples la edad legal para beber en tu país.
            </p>

            {/* CTA buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full">
              <button 
                id="btn-verify-yes"
                onClick={() => onVerifyAge(true)}
                className="flex-1 bg-gradient-to-r from-agave to-emerald-900 border border-emerald-800 text-arena font-serif tracking-widest text-xs uppercase py-4 rounded-xl font-bold shadow-md hover:shadow-emerald-950/40 hover:-translate-y-0.5 transition-all duration-300 pointer-events-auto"
              >
                Sí, soy mayor
              </button>
              <button 
                id="btn-verify-no"
                onClick={() => onVerifyAge(false)}
                className="flex-1 border border-red-900/40 bg-zinc-900/50 hover:bg-red-950/20 text-red-400 font-serif tracking-widest text-xs uppercase py-4 rounded-xl transition-all duration-300"
              >
                No, salir
              </button>
            </div>
          </motion.div>

          {/* Bottom warning brand tagline */}
          <div className="text-[10px] tracking-[0.4em] uppercase text-zinc-500 font-mono border border-zinc-900 px-4 py-2 rounded">
            EL CONSUMO ABUSIVO PERJUDICA LA SALUD • EVITA EL EXCESO
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
