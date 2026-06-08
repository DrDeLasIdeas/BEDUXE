import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X } from 'lucide-react';
import { Variety } from '../types';
import BottleVisual from './BottleVisual';

interface ProductDetailModalProps {
  selectedVariety: Variety | null;
  onClose: () => void;
}

export default function ProductDetailModal({ selectedVariety, onClose }: ProductDetailModalProps) {
  return (
    <AnimatePresence>
      {selectedVariety && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[1000] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <motion.div 
            initial={{ scale: 0.95, y: 15 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, y: 15 }}
            className="bg-[#F9F0DF] text-agave overflow-hidden rounded-2xl w-full max-w-3xl border border-[#48533C]/20 shadow-2xl relative"
          >
            {/* Corner decoration Mitla Brackets */}
            <div className="absolute top-4 left-4 w-4 h-4 border-t border-l border-gold-accent" />
            <div className="absolute top-4 right-4 w-4 h-4 border-t border-r border-gold-accent" />

            {/* Close Button top-right corner absolute */}
            <button 
              onClick={onClose}
              className="absolute top-4 right-4 z-20 p-2 text-agave hover:text-terracota hover:scale-105 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="grid grid-cols-1 md:grid-cols-2">
              {/* Image Section on left */}
              <div className="p-8 bg-gradient-to-b from-stone-100 to-stone-200/50 flex flex-col items-center justify-center border-b md:border-b-0 md:border-r border-stone-200 min-h-[300px]">
                <BottleVisual variety={selectedVariety} size="lg" />
                <p className="font-mono text-[9px] tracking-widest uppercase text-stone-400 mt-4">
                  Mezcal Joven 100% Puro • Lote Único
                </p>
              </div>

              {/* Specification Content Section on right */}
              <div className="p-8 flex flex-col justify-between max-h-[90vh] overflow-y-auto">
                <div className="space-y-4">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-[#8B6B1E] block">
                    Envasado de Origen
                  </span>
                  
                  <h3 className="font-serif text-3xl font-extrabold uppercase tracking-wide leading-none text-agave">
                    {selectedVariety.name}
                  </h3>
                  
                  <p className="text-xs uppercase tracking-widest text-[#7F341E] font-bold">
                    {selectedVariety.scientificName}
                  </p>

                  <div className="h-px bg-stone-200 w-full" />

                  <div className="space-y-3 font-sans text-xs">
                    <div>
                      <span className="font-bold text-[#48533C] uppercase tracking-wider block">Graduación Alcohólica:</span>
                      <p className="text-stone-600 font-light mt-0.5">{selectedVariety.alcVolume} • Destilación doble</p>
                    </div>
                    <div>
                      <span className="font-bold text-[#48533C] uppercase tracking-wider block">Inspección de Color:</span>
                      <p className="text-stone-600 font-light mt-0.5">{selectedVariety.color}</p>
                    </div>
                    <div>
                      <span className="font-bold text-[#48533C] uppercase tracking-wider block">Aromática en Nariz:</span>
                      <p className="text-stone-600 font-light mt-0.5">{selectedVariety.aroma}</p>
                    </div>
                    <div>
                      <span className="font-bold text-[#48533C] uppercase tracking-wider block">Sabor en Boca:</span>
                      <p className="text-stone-600 font-light mt-0.5">{selectedVariety.taste}</p>
                    </div>
                    <div>
                      <span className="font-bold text-[#48533C] uppercase tracking-wider block">Maridaje Recomendado:</span>
                      <p className="text-stone-600 font-light mt-0.5">{selectedVariety.pairing}</p>
                    </div>
                  </div>
                </div>

                {/* Quote of Maestro */}
                <div className="mt-6 p-4 rounded-xl border border-[#48533C]/10 bg-[#48533C]/5 relative">
                  <p className="text-xs leading-relaxed text-slate-800 font-light italic pl-2">
                    {selectedVariety.quote}
                  </p>
                  <p className="text-[9px] uppercase tracking-widest text-[#8B6B1E] font-bold text-right mt-2 mr-2">
                    — Maestro Hermenegildo Rodríguez
                  </p>
                </div>

                <button 
                  onClick={onClose}
                  className="mt-6 w-full bg-agave text-arena font-serif text-xs font-bold tracking-widest uppercase py-4 rounded hover:bg-emerald-900 transition-colors cursor-pointer"
                >
                  Cerrar Detalle
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
