import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, ArrowRight } from 'lucide-react';
import { VARIETIES } from '../data';
import { Variety } from '../types';
import BrandEmblem from './BrandEmblem';

interface FlavorQuizProps {
  onSelectVariety: (variety: Variety) => void;
}

export default function FlavorQuiz({ onSelectVariety }: FlavorQuizProps) {
  const [quizStep, setQuizStep] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<string[]>([]);
  const [recommendedMezcal, setRecommendedMezcal] = useState<Variety | null>(null);

  const handleQuizAnswer = (answer: string) => {
    const nextAnswers = [...quizAnswers, answer];
    setQuizAnswers(nextAnswers);

    if (quizStep < 2) {
      setQuizStep(quizStep + 1);
    } else {
      const flavor = nextAnswers[0];
      let recommendation: Variety | undefined;

      if (flavor === 'dulce') {
        recommendation = VARIETIES.find((v) => v.id === 'tobala');
      } else if (flavor === 'frutal') {
        recommendation = VARIETIES.find((v) => v.id === 'chuparrosas');
      } else if (flavor === 'rustico') {
        recommendation = VARIETIES.find((v) => v.id === 'espadilla');
      } else {
        recommendation = VARIETIES.find((v) => v.id === 'espadin');
      }

      setRecommendedMezcal(recommendation || VARIETIES[0]);
      setQuizStep(3);
    }
  };

  const resetQuiz = () => {
    setQuizStep(0);
    setQuizAnswers([]);
    setRecommendedMezcal(null);
  };

  return (
    <section 
      id="quiz" 
      className="py-20 bg-agave text-arena relative overflow-hidden animate-fade-in"
    >
      <div className="absolute inset-y-0 left-0 w-1/4 opacity-[0.03] select-none pointer-events-none">
        {/* Faint watermark tribal symbols */}
        <BrandEmblem className="w-96 h-96" />
      </div>

      <div className="max-w-4xl mx-auto px-6 relative z-10 bg-black/20 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/10 shadow-2xl">
        <div className="text-center max-w-xl mx-auto mb-8">
          <span className="text-[10px] uppercase font-mono tracking-[0.35em] text-gold-accent font-bold block mb-2">Selector Inmersivo</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-extrabold tracking-widest uppercase">
            Encuentra tu Destilado Ideal
          </h2>
          <p className="text-xs text-white/70 font-light mt-2 max-w-sm mx-auto">
            Responda estas breves preguntas y nuestro Maestro Mezcalero le sugerirá la variedad idónea para su paladar.
          </p>
        </div>

        <div className="h-px bg-white/10 w-full mb-8" />

        {/* QUIZ INTERACTION CARD CHANGER */}
        <AnimatePresence mode="wait">
          {quizStep === 0 && (
            <motion.div 
              key="step0"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <p className="font-serif text-base tracking-widest uppercase text-center text-gold-accent font-semibold">
                1. Seleccione su perfil organoléptico preferido:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <button 
                  onClick={() => handleQuizAnswer('citrico')}
                  className="p-5 border border-white/15 hover:border-gold-accent/50 bg-white/5 rounded-xl hover:bg-white/10 transition-all text-left group cursor-pointer"
                >
                  <p className="font-serif text-sm font-bold uppercase tracking-widest text-[#F9F0DF]">Cítrico, Sabia &amp; Herbáceo</p>
                  <p className="text-xs text-white/50 font-light mt-1">Notas herbales, matorral, aromas de la mañana fresca en Oaxaca.</p>
                </button>
                <button 
                  onClick={() => handleQuizAnswer('dulce')}
                  className="p-5 border border-white/15 hover:border-gold-accent/50 bg-white/5 rounded-xl hover:bg-white/10 transition-all text-left group cursor-pointer"
                >
                  <p className="font-serif text-sm font-bold uppercase tracking-widest text-[#F9F0DF]">Dulce, Nuez &amp; Cacao</p>
                  <p className="text-xs text-white/50 font-light mt-1">Sabor untuoso, caramelo tostado, maderas finas y especias.</p>
                </button>
                <button 
                  onClick={() => handleQuizAnswer('frutal')}
                  className="p-5 border border-white/15 hover:border-gold-accent/50 bg-white/5 rounded-xl hover:bg-white/10 transition-all text-left group cursor-pointer"
                >
                  <p className="font-serif text-sm font-bold uppercase tracking-widest text-[#F9F0DF]">Frutas Exóticas &amp; Flores</p>
                  <p className="text-xs text-white/50 font-light mt-1">Manzana verde picada, peras, anís matutino y cuerpo etéreo.</p>
                </button>
                <button 
                  onClick={() => handleQuizAnswer('rustico')}
                  className="p-5 border border-white/15 hover:border-gold-accent/50 bg-white/5 rounded-xl hover:bg-white/10 transition-all text-left group cursor-pointer"
                >
                  <p className="font-serif text-sm font-bold uppercase tracking-widest text-[#F9F0DF]">Rústico, Pino &amp; Humo</p>
                  <p className="text-xs text-white/50 font-light mt-1">Picor balsámico intenso de pimienta, resinas del bosque y encino.</p>
                </button>
              </div>
            </motion.div>
          )}

          {quizStep === 1 && (
            <motion.div 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <p className="font-serif text-base tracking-widest uppercase text-center text-gold-accent font-semibold">
                2. ¿Cuál será la ocasión principal de degustación?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button 
                  onClick={() => handleQuizAnswer('celebracion')}
                  className="p-6 border border-white/15 bg-white/5 rounded-xl hover:bg-[#F9F0DF]/10 transition-all text-center cursor-pointer text-[#F9F0DF]"
                >
                  <p className="font-serif text-sm font-bold uppercase">Celebración Mística</p>
                  <p className="text-[11px] text-white/40 font-light mt-1">Para compartir con seres afines.</p>
                </button>
                <button 
                  onClick={() => handleQuizAnswer('meditacion')}
                  className="p-6 border border-white/15 bg-white/5 rounded-xl hover:bg-[#F9F0DF]/10 transition-all text-center cursor-pointer text-[#F9F0DF]"
                >
                  <p className="font-serif text-sm font-bold uppercase">Lenta &amp; Solitaria</p>
                  <p className="text-[11px] text-white/40 font-light mt-1">Degustar sorbo a sorbo reflexionando.</p>
                </button>
                <button 
                  onClick={() => handleQuizAnswer('maridaje')}
                  className="p-6 border border-white/15 bg-white/5 rounded-xl hover:bg-[#F9F0DF]/10 transition-all text-center cursor-pointer text-[#F9F0DF]"
                >
                  <p className="font-serif text-sm font-bold uppercase">Maridaje Gastronómico</p>
                  <p className="text-[11px] text-white/40 font-light mt-1">Acompañando platillos mexicanos excelsos.</p>
                </button>
              </div>
            </motion.div>
          )}

          {quizStep === 2 && (
            <motion.div 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <p className="font-serif text-base tracking-widest uppercase text-center text-gold-accent font-semibold">
                3. ¿Cuál es su experiencia previa con el Mezcal?
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <button 
                  onClick={() => handleQuizAnswer('iniciando')}
                  className="p-6 border border-white/15 bg-white/5 rounded-xl hover:bg-white/10 transition-all text-center cursor-pointer text-[#F9F0DF]"
                >
                  <p className="font-serif text-sm font-bold uppercase">Iniciando Camino</p>
                  <p className="text-[11px] text-white/40 font-light mt-1">Busco un perfil balanceado y amigable.</p>
                </button>
                <button 
                  onClick={() => handleQuizAnswer('conocedor')}
                  className="p-6 border border-white/15 bg-white/5 rounded-xl hover:bg-white/10 transition-all text-center cursor-pointer text-[#F9F0DF]"
                >
                  <p className="font-serif text-sm font-bold uppercase">Conocedor</p>
                  <p className="text-[11px] text-white/40 font-light mt-1">Aprecio la complejidad silvestre y notas únicas.</p>
                </button>
                <button 
                  onClick={() => handleQuizAnswer('maestro')}
                  className="p-6 border border-white/15 bg-white/5 rounded-xl hover:bg-white/10 transition-all text-center cursor-pointer text-[#F9F0DF]"
                >
                  <p className="font-serif text-sm font-bold uppercase">Maestro del Paladar</p>
                  <p className="text-[11px] text-white/40 font-light mt-1">Busco expresiones salvajes rudas de alta graduación.</p>
                </button>
              </div>
            </motion.div>
          )}

          {quizStep === 3 && recommendedMezcal && (
            <motion.div 
              key="result"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-6"
            >
              <div className="inline-block p-2.5 rounded-full bg-gold-accent/20 border border-gold-accent/40 animate-pulse mb-2">
                <Sparkles className="w-6 h-6 text-gold-accent" />
              </div>
              
              <h3 className="font-serif text-sm tracking-widest text-[#F9F0DF]/60 uppercase font-bold leading-none">
                Resultado de la Alquimia:
              </h3>
              
              <p className="font-serif text-4xl font-extrabold uppercase tracking-wide text-arena">
                Beduxe {recommendedMezcal.name}
              </p>

              <p className="text-xs uppercase tracking-[0.2em] text-gold-accent font-semibold italic">
                {recommendedMezcal.scientificName}
              </p>

              <p className="text-xs text-[#F9F0DF]/80 max-w-sm mx-auto leading-relaxed font-light">
                Basado en sus preferencias, le sugerimos enormemente este lote. {recommendedMezcal.description}
              </p>

              {/* Displaying match attributes directly */}
              <div className="bg-[#111] p-4 rounded-xl border border-white/10 max-w-sm mx-auto grid grid-cols-2 gap-4 text-left">
                <div>
                  <span className="text-[9px] text-[#8B6B1E] uppercase tracking-widest block font-bold">Aroma Recomendado</span>
                  <span className="text-[10px] text-[#F9F0DF] leading-tight block truncate mt-0.5">{recommendedMezcal.aroma}</span>
                </div>
                <div>
                  <span className="text-[9px] text-[#8B6B1E] uppercase tracking-widest block font-bold">Maridaje Ideal</span>
                  <span className="text-[10px] text-[#F9F0DF] leading-tight block truncate mt-0.5">{recommendedMezcal.pairing}</span>
                </div>
              </div>

              <div className="flex gap-4 justify-center pt-4">
                <button 
                  onClick={() => onSelectVariety(recommendedMezcal)}
                  className="bg-arena text-agave font-serif text-xs font-bold tracking-widest uppercase px-8 py-3.5 rounded hover:bg-gold-accent hover:text-arena transition-all shadow-lg cursor-pointer"
                >
                  Detalles Completos
                </button>
                <button 
                  onClick={resetQuiz}
                  className="border border-white/30 text-arena font-serif text-[11px] tracking-widest uppercase px-6 py-3.5 rounded hover:bg-white/5 transition-all cursor-pointer"
                >
                  Repetir Quiz
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
