import React from 'react';
import { motion } from 'motion/react';
import { Info } from 'lucide-react';
import { PROCESS_STEPS } from '../data';

// Custom SVG step icons selector
function StepIcon({ stepNumber }: { stepNumber: string }) {
  if (stepNumber === '01') {
    return (
      <svg className="w-12 h-12 stroke-arena group-hover:scale-110 transition-transform duration-500" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M42 20C40 24 38 32 32 32C26 32 24 24 22 20" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M32 32V48" stroke="currentColor" strokeWidth="2" />
        <path d="M26 38H38" stroke="currentColor" strokeWidth="1.5" />
        <path d="M24 44H40" stroke="currentColor" strokeWidth="1.5" />
        <path d="M16 28C19 28 22 34 22 40" stroke="currentColor" strokeWidth="1" />
        <path d="M48 28C45 28 42 34 42 40" stroke="currentColor" strokeWidth="1" />
      </svg>
    );
  }
  if (stepNumber === '02') {
    return (
      <svg className="w-12 h-12 stroke-arena group-hover:scale-110 transition-transform duration-500" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
        <path d="M18 44H46M22 48H42" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        <path d="M32 16C36 24 38 28 32 36C26 28 28 24 32 16Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
        <path d="M24 26C28 30 29 32 26 36C23 32 22 30 24 26Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M40 26C36 30 35 32 38 36C41 32 42 30 40 26Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    );
  }
  if (stepNumber === '03') {
    return (
      <svg className="w-12 h-12 stroke-arena group-hover:scale-110 transition-transform duration-500" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="32" cy="32" r="14" stroke="currentColor" strokeWidth="2" />
        <circle cx="32" cy="32" r="4" fill="currentColor" />
        <path d="M32 18V10M32 54V46M18 32H10M54 32H46" stroke="currentColor" strokeWidth="1.5" />
        <path d="M22.1 22.1L16.4 16.4M41.9 41.9L47.6 47.6" stroke="currentColor" strokeWidth="1.5" />
      </svg>
    );
  }
  return (
    <svg className="w-12 h-12 stroke-arena group-hover:scale-110 transition-transform duration-500" viewBox="0 0 64 64" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="32" cy="32" r="28" stroke="currentColor" strokeWidth="1.5" strokeDasharray="4 4" />
      <path d="M24 46C24 40 26 34 32 34C38 34 40 40 40 46H24Z" stroke="currentColor" strokeWidth="2" />
      <path d="M32 34V24C32 20 38 18 38 14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M38 14H46M46 14V30" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M43 36C45 36 47 38 47 40V44" stroke="currentColor" strokeWidth="1" />
      <circle cx="47" cy="46" r="1.5" fill="currentColor" />
    </svg>
  );
}

export default function ProcessSection() {
  return (
    <section 
      id="proceso" 
      className="bg-agave text-arena py-24 relative overflow-hidden"
    >
      {/* Geometric Mayan scrollwork vectors */}
      <div className="absolute inset-x-0 top-0 h-1.5 opacity-20 bg-gradient-to-r from-transparent via-arena to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="text-center max-w-2xl mx-auto space-y-4 mb-16">
          <span className="text-xs uppercase tracking-[0.4em] text-arena/60 font-semibold block">La Alquimia del Desierto</span>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[0.18em] uppercase text-arena leading-tight">
            Proceso Ancestral
          </h2>
          <div className="h-1 w-24 bg-gold-accent mx-auto" />
          <p className="text-xs sm:text-sm tracking-[0.08em] font-light text-[#F9F0DF]/80 max-w-lg mx-auto leading-relaxed">
            Respetamos rigurosamente los cuatro pilares fundamentales del mezcal de palenque tradicional. Sin aditivos aceleradores ni alteración química.
          </p>
        </div>

        {/* Grid of 4 steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {PROCESS_STEPS.map((step, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.15, duration: 0.6 }}
              className="group relative p-8 border border-white/10 rounded-2xl bg-black/10 backdrop-blur-sm hover:bg-black/35 hover:border-gold-accent/40 transition-all duration-300 flex flex-col justify-between"
            >
              {/* Visual Step number */}
              <div className="absolute top-4 right-6 text-sm font-mono tracking-widest opacity-25 text-gold-accent group-hover:opacity-65 transition-opacity">
                STEP {step.number}
              </div>

              <div>
                <div className="mb-6 inline-block p-3 rounded-xl bg-white/5 border border-white/10 group-hover:border-gold-accent/30 group-hover:bg-gold-accent/10 transition-colors text-arena">
                  <StepIcon stepNumber={step.number} />
                </div>

                <h3 className="font-serif text-lg tracking-widest uppercase font-bold text-arena mb-3 group-hover:text-gold-accent transition-colors">
                  {step.title}
                </h3>
                
                <p className="text-xs sm:text-sm tracking-wide text-arena/80 font-light leading-relaxed mb-6">
                  {step.description}
                </p>
              </div>

              {/* Micro educational nugget inside step */}
              <div className="border-t border-white/10 pt-4 mt-auto">
                <div className="flex gap-2 items-start">
                  <Info className="w-3.5 h-3.5 text-gold-accent shrink-0 mt-0.5" />
                  <span className="text-[10px] leading-relaxed text-[#F9F0DF]/60 font-medium italic">
                    💡 {step.curiosity}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
