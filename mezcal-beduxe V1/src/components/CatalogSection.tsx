import React from 'react';
import { ArrowRight } from 'lucide-react';
import { VARIETIES } from '../data';
import { Variety } from '../types';
import BottleVisual from './BottleVisual';

interface CatalogSectionProps {
  onSelectVariety: (variety: Variety) => void;
}

export default function CatalogSection({ onSelectVariety }: CatalogSectionProps) {
  return (
    <section 
      id="catalogo" 
      className="py-24 max-w-7xl mx-auto px-6"
    >
      <div className="text-center max-w-2xl mx-auto space-y-4 mb-20">
        <span className="text-xs uppercase tracking-[0.4em] text-gold-accent font-semibold block">Colección Exclusiva</span>
        <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-[0.18em] uppercase text-agave leading-tight">
          Nuestros Mezcales
        </h2>
        <div className="h-1 w-24 bg-terracota mx-auto" />
        <p className="text-xs sm:text-sm tracking-[0.08em] font-light text-stone-600 max-w-md mx-auto leading-relaxed">
          Haga clic en <span className="font-medium text-agave">"Descubrir"</span> para revelar el perfil organoléptico detallado, notas de maridaje y cita de cata de cada lote.
        </p>
      </div>

      {/* Catalog grid elements */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {VARIETIES.map((variety) => (
          <div 
            key={variety.id}
            className="group bg-white rounded-2xl p-6 border border-stone-200 shadow-lg relative flex flex-col justify-between transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 animate-fade-in"
          >
            {/* Badge top ribbon */}
            <div className="absolute top-4 left-6">
              <span className="text-[9px] font-semibold tracking-widest uppercase bg-[#F9F0DF] border border-agave/20 text-agave px-2.5 py-1 rounded-full">
                • {variety.type}
              </span>
            </div>

            {/* Central Bottle vector illustration */}
            <div className="flex justify-center items-center py-6 bg-gradient-to-b from-[#F9F0DF]/20 to-transparent rounded-xl mb-6 relative">
              <BottleVisual variety={variety} size="md" />

              {/* Micro shadow projection */}
              <div className="absolute bottom-4 w-16 h-2 bg-stone-900/10 rounded-full blur-[3px]" />
            </div>

            {/* Information core */}
            <div className="space-y-3">
              <div className="flex justify-between items-baseline">
                <h3 className="font-serif text-xl font-bold tracking-wider text-agave uppercase">
                  {variety.name}
                </h3>
                <span className="text-xs font-semibold text-gold-accent font-mono">
                  {variety.alcVolume}
                </span>
              </div>
              
              <p className="text-[11px] uppercase tracking-widest text-[#8B6B1E] font-medium leading-none">
                {variety.scientificName}
              </p>

              <p className="text-xs text-stone-600 font-light leading-relaxed line-clamp-3">
                {variety.description}
              </p>

              {/* Quick Flavor Bar gauges */}
              <div className="space-y-1.5 pt-3 border-t border-stone-100">
                <div className="flex justify-between items-center text-[10px] tracking-wider uppercase text-stone-500">
                  <span>Cuerpo y Dulzor</span>
                  <span className="font-bold text-stone-800">{variety.sweetnessIntensity}/5</span>
                </div>
                <div className="w-full h-1 bg-stone-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-terracota" 
                    style={{ width: `${(variety.sweetnessIntensity / 5) * 100}%` }} 
                  />
                </div>

                <div className="flex justify-between items-center text-[10px] tracking-wider uppercase text-stone-500">
                  <span>Ahumado</span>
                  <span className="font-bold text-stone-800">{variety.smokeIntensity}/5</span>
                </div>
                <div className="w-full h-1 bg-stone-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full bg-agave" 
                    style={{ width: `${(variety.smokeIntensity / 5) * 100}%` }} 
                  />
                </div>
              </div>
            </div>

            {/* Reveal Interactive Overlay Drawer button */}
            <button 
              onClick={() => onSelectVariety(variety)}
              className="mt-6 w-full bg-agave text-arena font-serif tracking-widest text-xs uppercase py-3.5 rounded-lg font-bold border border-emerald-950 shadow hover:bg-emerald-900 transition-all active:scale-[0.98] flex items-center justify-center gap-1 cursor-pointer"
            >
              Descubrir Variedad <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}
