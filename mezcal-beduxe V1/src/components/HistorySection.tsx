import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { HISTORY_SLIDES } from '../data';

export default function HistorySection() {
  const [historySlide, setHistorySlide] = useState(0);

  // Autoplay for history slide carousel
  useEffect(() => {
    const timer = setInterval(() => {
      setHistorySlide((prev) => (prev + 1) % HISTORY_SLIDES.length);
    }, 8000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section 
      id="historia" 
      className="py-24 max-w-7xl mx-auto px-6 relative"
    >
      {/* Decorative watermarks resembling the volcanic soils of Jilotepequillo */}
      <div className="absolute top-10 right-10 opacity-[0.03] select-none pointer-events-none">
        <Compass className="w-96 h-96" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        {/* Col 1: Deep textual narration */}
        <div className="lg:col-span-6 space-y-8">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.35em] text-gold-accent font-bold block">San Lorenzo Jilotepequillo</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-[0.2em] uppercase text-agave leading-tight">
              Nuestra Historia
            </h2>
            <div className="h-1 w-20 bg-terracota" />
          </div>

          <p className="font-serif text-lg md:text-xl text-stone-800 leading-relaxed font-semibold italic border-l-4 border-gold-accent pl-4">
            "Beduxe" es un susurro prehispánico que en lengua Zapoteca significa <span className="text-terracota">"lo que nace"</span> o <span className="text-terracota">"lo que brota de la entraña de la tierra"</span>.
          </p>

          <div className="space-y-6 text-stone-700 font-light text-sm md:text-base leading-relaxed">
            <p>
              Enclavado en los límites de la Sierra Sur y la región del Istmo de Oaxaca, el recóndito poblado de <strong>San Lorenzo Jilotepequillo</strong> custodia una mística única. Aquí, entre suelos altos ricos en caliza y arcilla volcánica, crece de manera lenta y noble el maguey silvestre.
            </p>
            <p>
              Nuestra marca rinde homenaje a la mística ancestral. Guiados por recetas tradicionales transmitidas oralmente de padres a hijos, el Maestro Mezcalero Hermenegildo Rodríguez preserva las técnicas heredadas de destilación en alambiques de cobre calentados rigurosamente con leña de encino.
            </p>
            <p>
              Cada gota de Mezcal Beduxe es una manifestación líquida de fertilidad y nacimiento ritualizado. No es un producto en serie; es una obra de arte viva que respeta los tiempos biológicos del agave y los ciclos de lluvia de nuestra geografía sagrada.
            </p>
          </div>

          {/* Quick specifications line */}
          <div className="grid grid-cols-3 gap-4 border-t border-agave/20 pt-8 mt-4">
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#8B6B1E] block font-semibold mb-1">Altitud</span>
              <span className="font-serif text-lg font-bold text-agave">2,100 msnm</span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#8B6B1E] block font-semibold mb-1">Tradición</span>
              <span className="font-serif text-lg font-bold text-agave">Familiar</span>
            </div>
            <div>
              <span className="text-[10px] uppercase tracking-widest text-[#8B6B1E] block font-semibold mb-1">Destilados</span>
              <span className="font-serif text-lg font-bold text-agave">Lote Limitado</span>
            </div>
          </div>
        </div>

        {/* Col 2: High end Carousel representing the steps & imagery of Mezcal Beduxe */}
        <div className="lg:col-span-6 relative flex flex-col items-center">
          {/* Elegant double border frame behind the carousel */}
          <div className="absolute inset-4 border border-gold-accent/30 pointer-events-none -translate-x-3 -translate-y-3 rounded-2xl z-0" />

          <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-arena bg-[#111] max-w-md w-full z-10 group h-[520px] flex flex-col justify-end">
            {/* Image with AnimatePresence for smooth sliding style transitions */}
            <AnimatePresence mode="wait">
              <motion.img 
                key={historySlide}
                src={HISTORY_SLIDES[historySlide].image} 
                alt={HISTORY_SLIDES[historySlide].title} 
                initial={{ opacity: 0, scale: 1.05 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-0 w-full h-full object-cover filter brightness-90"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>

            {/* Dark luxury gradient on bottom to make text highly readable */}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/60 to-transparent h-2/3 pointer-events-none" />

            {/* Top glass badge indicating step count */}
            <div className="absolute top-4 left-4 z-20 bg-black/60 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 text-[9px] tracking-[0.2em] font-mono text-gold-accent uppercase flex items-center gap-1.5 shadow-md">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-accent animate-pulse" />
              Paso {historySlide + 1} de {HISTORY_SLIDES.length}
            </div>

            {/* Carousel Arrows */}
            <div className="absolute inset-y-0 inset-x-3 flex items-center justify-between z-25 pointer-events-none">
              <button
                type="button"
                onClick={() => setHistorySlide((prev) => (prev - 1 + HISTORY_SLIDES.length) % HISTORY_SLIDES.length)}
                className="w-10 h-10 rounded-full bg-black/50 hover:bg-gold-accent/90 border border-white/10 flex items-center justify-center text-[#F9F0DF] pointer-events-auto hover:scale-105 active:scale-95 transition-all shadow-lg hover:text-black hover:border-gold-accent font-bold"
                title="Anterior"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                type="button"
                onClick={() => setHistorySlide((prev) => (prev + 1) % HISTORY_SLIDES.length)}
                className="w-10 h-10 rounded-full bg-black/50 hover:bg-gold-accent/90 border border-white/10 flex items-center justify-center text-[#F9F0DF] pointer-events-auto hover:scale-105 active:scale-95 transition-all shadow-lg hover:text-black hover:border-gold-accent font-bold"
                title="Siguiente"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Narrative Text Block Overlaid with smooth state transitions */}
            <div className="relative z-20 p-6 md:p-8 text-neutral-200 flex flex-col justify-end select-none pointer-events-none w-full">
              <AnimatePresence mode="wait">
                <motion.div
                  key={historySlide}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -15 }}
                  transition={{ duration: 0.4 }}
                  className="space-y-2"
                >
                  <span className="text-[10px] uppercase tracking-[0.25em] text-gold-accent font-bold font-mono">
                    {HISTORY_SLIDES[historySlide].label}
                  </span>
                  <h3 className="font-serif text-xl md:text-2xl tracking-wider uppercase font-extrabold text-arena">
                    {HISTORY_SLIDES[historySlide].title}
                  </h3>
                  <p className="text-xs text-arena/90 font-light leading-relaxed">
                    {HISTORY_SLIDES[historySlide].spec}
                  </p>
                  <p className="text-[11px] text-gold-accent font-medium leading-relaxed italic border-l-2 border-gold-accent/50 pl-2 mt-2">
                    {HISTORY_SLIDES[historySlide].quote}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Slide Navigation Indicators (Circles/dots) */}
          <div className="flex items-center gap-2.5 mt-5 z-20">
            {HISTORY_SLIDES.map((_, index) => (
              <button
                type="button"
                key={index}
                onClick={() => setHistorySlide(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  historySlide === index 
                    ? 'w-8 bg-gold-accent' 
                    : 'w-2 bg-agave/30 hover:bg-agave/60'
                }`}
                aria-label={`Ir al paso ${index + 1}`}
              />
            ))}
          </div>

          {/* Floating side seal badge */}
          <div className="absolute -bottom-8 -right-2 md:right-4 bg-agave border border-gold-accent/40 text-arena px-5 py-3 rounded-xl shadow-xl z-20 flex flex-col items-center">
            <span className="text-[9px] uppercase tracking-widest font-mono text-gold-accent">Calidad</span>
            <span className="font-serif text-xs uppercase font-bold tracking-widest">Garantizada</span>
          </div>
        </div>
      </div>
    </section>
  );
}
