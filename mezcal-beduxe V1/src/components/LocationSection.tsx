import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Users, Thermometer, CloudRain, WifiOff, Map, Compass, MapPin } from 'lucide-react';

export default function LocationSection() {
  const [locationTab, setLocationTab] = useState<'map' | 'photos' | 'reviews'>('map');

  return (
    <section 
      id="ubicacion" 
      className="py-24 bg-[#EFECE6] text-stone-900 border-t border-stone-200 relative overflow-hidden animate-fade-in"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        
        {/* Col 1: Terroir Stats Grid and Narrative */}
        <div className="lg:col-span-5 space-y-8">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.4em] text-gold-accent font-bold block">Sierra Sur de Oaxaca</span>
            <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-black tracking-[0.15em] uppercase text-agave leading-tight">
              Ubicación
            </h2>
            <div className="h-1 w-20 bg-terracota" />
          </div>

          <p className="font-serif text-lg text-stone-700 leading-relaxed font-semibold italic border-l-4 border-[#8B6B1E] pl-4">
            "San Lorenzo Jilotepequillo es un santuario enclavado en las nubes, un palenque detenido en el tiempo donde el maguey silvestre crece en paz."
          </p>

          <div className="space-y-4 text-stone-600 font-light text-sm sm:text-base leading-relaxed">
            <p>
              Nuestra cuna, <strong>San Lorenzo Jilotepequillo</strong>, se ubica en el escarpado municipio de <strong>Santa María Ecatepec, Oaxaca</strong>. De difícil acceso pero de herencia incalculable, este pueblo custodia un ecosistema privilegiado para la maduración del agave silvestre.
            </p>
            <p>
              <strong>Cómo Llegar:</strong> Se asciende a través de sinuosos caminos de terracería que serpentean las altas cumbres de la Sierra Sur, cruzando densos pinales y neblina. Un viaje asombroso que culmina en un valle recóndito donde late el corazón artesanal de Mezcal Beduxe.
            </p>
          </div>

          {/* Bento statistics grid */}
          <div className="grid grid-cols-2 gap-4 pt-4">
            <div className="bg-white/80 backdrop-blur border border-stone-200 p-4 rounded-xl shadow-sm">
              <div className="flex items-center gap-2 text-gold-accent mb-2">
                <Users className="w-5 h-5 flex-shrink-0" />
                <span className="text-[10px] font-mono tracking-wider uppercase font-bold text-[#8B6B1E]">Población</span>
              </div>
              <p className="font-serif text-lg font-bold text-agave">564 Habitantes</p>
              <p className="text-[10px] text-stone-500 font-light leading-snug mt-1">Guardianes ancestrales de la tradición mezcalera.</p>
            </div>

            <div className="bg-white/80 backdrop-blur border border-stone-200 p-4 rounded-xl shadow-sm">
              <div className="flex items-center gap-2 text-[#8B6B1E] mb-2">
                <Thermometer className="w-5 h-5 flex-shrink-0" />
                <span className="text-[10px] font-mono tracking-wider uppercase font-bold">Clima Medio</span>
              </div>
              <p className="font-serif text-lg font-bold text-agave">16.9ºC Templado</p>
              <p className="text-[10px] text-stone-500 font-light leading-snug mt-1">Suelo fresco que ralentiza la maduración del agave.</p>
            </div>

            <div className="bg-white/80 backdrop-blur border border-stone-200 p-4 rounded-xl shadow-sm">
              <div className="flex items-center gap-2 text-blue-800 mb-2">
                <CloudRain className="w-5 h-5 flex-shrink-0" />
                <span className="text-[10px] font-mono tracking-wider uppercase font-bold text-[#8B6B1E]">Pluviosidad</span>
              </div>
              <p className="font-serif text-lg font-bold text-agave">226 Días de Lluvia</p>
              <p className="text-[10px] text-stone-500 font-light leading-snug mt-1">Sin caídas de nieve registradas en las últimas décadas.</p>
            </div>

            <div className="bg-white/80 backdrop-blur border border-stone-200 p-4 rounded-xl shadow-sm">
              <div className="flex items-center gap-2 text-stone-500 mb-2">
                <WifiOff className="w-5 h-5 flex-shrink-0" />
                <span className="text-[10px] font-mono tracking-wider uppercase font-bold text-[#8B6B1E]">Conectividad</span>
              </div>
              <p className="font-serif text-lg font-bold text-agave">Baja Densidad</p>
              <p className="text-[10px] text-stone-500 font-light leading-snug mt-1">56.9% viviendas con celular, 44.4% con internet.</p>
            </div>
          </div>
        </div>

        {/* Col 2: Interactive Map widget with tabs and testimonials */}
        <div className="lg:col-span-7 bg-white/70 backdrop-blur border border-stone-200 p-6 md:p-8 rounded-2xl shadow-xl flex flex-col justify-between min-h-[580px] relative font-sans">
          
          {/* Widget Header tabs selectors */}
          <div className="flex flex-wrap gap-2 border-b border-stone-200 pb-4 mb-6 justify-between items-center bg-transparent">
            <span className="text-xs font-serif font-black tracking-widest text-[#8B6B1E] uppercase">Explorar Jilotepequillo</span>
            <div className="flex gap-1.5 pt-2 sm:pt-0">
              <button 
                onClick={() => setLocationTab('map')}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono text-[9px] tracking-widest uppercase transition-all font-bold cursor-pointer ${
                  locationTab === 'map' 
                    ? 'bg-agave text-arena shadow-md' 
                    : 'bg-[#F1EDE8] text-stone-600 hover:bg-[#E5DFD4]'
                }`}
              >
                <Map className="w-3 h-3" /> Mapa
              </button>
              <button 
                onClick={() => setLocationTab('photos')}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono text-[9px] tracking-widest uppercase transition-all font-bold cursor-pointer ${
                  locationTab === 'photos' 
                    ? 'bg-agave text-arena shadow-md' 
                    : 'bg-[#F1EDE8] text-stone-600 hover:bg-[#E5DFD4]'
                }`}
              >
                <Compass className="w-3 h-3" /> Fotos Realistas
              </button>
              <button 
                onClick={() => setLocationTab('reviews')}
                className={`flex items-center gap-1.5 px-3.5 py-2 rounded-full font-mono text-[9px] tracking-widest uppercase transition-all font-bold cursor-pointer ${
                  locationTab === 'reviews' 
                    ? 'bg-agave text-arena shadow-md' 
                    : 'bg-[#F1EDE8] text-stone-600 hover:bg-[#E5DFD4]'
                }`}
              >
                <Users className="w-3 h-3" /> Opini&oacute;n Local
              </button>
            </div>
          </div>

          {/* Simulated Interactive Leaflet Gray Map / OSM Embed */}
          {locationTab === 'map' && (
            <motion.div 
              key="map-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 flex-1 flex flex-col justify-between"
            >
              <div className="relative rounded-xl overflow-hidden h-[320px] border border-stone-300 shadow-inner bg-stone-100 flex flex-col justify-end">
                {/* Real OpenStreetMap frame styled grayscale with sepia premium tone */}
                <iframe 
                  width="100%" 
                  height="100%" 
                  frameBorder="0" 
                  scrolling="no" 
                  marginHeight={0} 
                  marginWidth={0} 
                  src="https://www.openstreetmap.org/export/embed.html?bbox=-95.7423%2C16.2425%2C-95.6457%2C16.3225&amp;layer=mapnik&amp;marker=16.2825%2C-95.6942"
                  style={{ filter: "grayscale(100%) contrast(1.15) opacity(0.85)" }}
                  className="absolute inset-0 w-full h-full"
                  title="Mapa de San Lorenzo Jilotepequillo"
                />
                
                {/* Decorative map legend */}
                <div className="absolute top-4 right-4 bg-[#111] text-arena border border-gold-accent px-3 py-1.5 rounded-md font-mono text-[9px] tracking-widest uppercase shadow-md flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                  San Lorenzo Jilotepequillo, Yautepec / Santa Mar&iacute;a Ecatepec
                </div>

                {/* Micro route guidelines card overlay bottom */}
                <div className="relative z-10 m-4 bg-white/95 backdrop-blur p-4 rounded-lg shadow-lg border border-stone-200">
                  <div className="flex gap-2 items-center text-xs font-serif font-black tracking-wider uppercase text-agave">
                    <MapPin className="w-4 h-4 text-gold-accent" /> Coordenadas de Palenque
                  </div>
                  <p className="text-[10px] font-mono text-stone-500 mt-1">16.2825° N, -95.6942° W • Altura 2,100 msnm</p>
                </div>
              </div>

              <div className="bg-[#EFECE6]/50 p-4 rounded-xl text-stone-700 text-xs font-light leading-relaxed flex gap-3">
                <span className="font-mono text-gold-accent font-bold">ℹ</span>
                <span>El trayecto desde la ciudad de Oaxaca toma aproximadamente 4.5 horas cruzando la imponente Sierra Madre del Sur. Recomendamos vehículo de tracci&oacute;n alta.</span>
              </div>
            </motion.div>
          )}

          {/* Photos carousel based on regional steps and mountains */}
          {locationTab === 'photos' && (
            <motion.div 
              key="photos-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-4 flex-1 flex flex-col justify-between"
            >
              <div className="grid grid-cols-2 gap-4 h-[320px]">
                <div className="relative rounded-xl overflow-hidden shadow-md group">
                  <img 
                    src="/src/assets/images/horno_tierra_hero_1780951205260.png" 
                    alt="Horno Cónico Bajo Tierra en Jilotepequillo"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-3">
                    <span className="block text-[8px] font-mono uppercase tracking-widest text-[#F9F0DF]/60">Nuestra Tierra</span>
                    <span className="block text-[10px] font-serif font-bold text-white uppercase tracking-wider">Horno de Foso</span>
                  </div>
                </div>

                <div className="relative rounded-xl overflow-hidden shadow-md group">
                  <img 
                    src="/src/assets/images/mezcaleros_team_1780951229416.png" 
                    alt="Maestros Mezcaleros Beduxe"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 p-3">
                    <span className="block text-[8px] font-mono uppercase tracking-widest text-[#F9F0DF]/60">Comunidad</span>
                    <span className="block text-[10px] font-serif font-bold text-white uppercase tracking-wider">Los Guardianes</span>
                  </div>
                </div>
              </div>

              <p className="text-stone-500 font-light text-xs text-center italic">
                "El paisaje, la flora endémica y las manos que lo laboran dan el perfil idílico a Beduxe."
              </p>
            </motion.div>
          )}

          {/* Testimonials and Local resident quotes */}
          {locationTab === 'reviews' && (
            <motion.div 
              key="reviews-view"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6 flex-1 flex flex-col justify-between"
            >
              <div className="space-y-6">
                {/* Don Hermilo quote card */}
                <div className="bg-[#EFECE6]/40 p-5 rounded-2xl border border-stone-200/60 shadow-sm relative">
                  <div className="flex gap-1 mb-2">
                    {"★★★★★".split("").map((s, i) => (
                      <span key={i} className="text-gold-accent text-xs">★</span>
                    ))}
                  </div>
                  <p className="font-serif text-sm italic text-stone-700 leading-relaxed font-light">
                    "Aquí en Jilotepequillo el tiempo pasa más lento. La lluvia constante de 226 días y el frío de la noche regulan el agave silvestre. No hay prisa, igual que con el buen mezcal."
                  </p>
                  <div className="flex items-center gap-3 mt-4 border-t border-stone-200 pt-3">
                    <div className="w-8 h-8 rounded-full bg-agave/10 flex items-center justify-center font-mono text-[10px] font-black text-agave">
                      DH
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-agave">Don Hermilo Rodríguez</p>
                      <p className="text-[9px] text-[#8B6B1E] uppercase tracking-widest font-semibold">62 años / Habitante del Pueblo</p>
                    </div>
                  </div>
                </div>

                {/* Mateo quote card */}
                <div className="bg-[#EFECE6]/40 p-5 rounded-2xl border border-stone-200/60 shadow-sm relative">
                  <div className="flex gap-1 mb-2">
                    {"★★★★★".split("").map((s, i) => (
                      <span key={i} className="text-gold-accent text-xs">★</span>
                    ))}
                  </div>
                  <p className="font-serif text-sm italic text-stone-700 leading-relaxed font-light">
                    "Llegar aquí no es fácil por las curvas de la Sierra Sur, pero cuando pones un pie en el palenque y sientes el olor al agave dulce saliendo del horno de piedra cónica bajo tierra, sabes que el viaje valió toda la pena."
                  </p>
                  <div className="flex items-center gap-3 mt-4 border-t border-stone-200 pt-3">
                    <div className="w-8 h-8 rounded-full bg-agave/10 flex items-center justify-center font-mono text-[10px] font-black text-agave">
                      M
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-wider text-agave">Mateo G&oacute;mez</p>
                      <p className="text-[9px] text-[#8B6B1E] uppercase tracking-widest font-semibold">28 años / Palenquero Jilotepequillo</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-emerald-900/5 p-4 border border-emerald-950/5 text-center text-stone-500 font-light text-[10px] rounded-lg">
                * Datos recopilados en base a censos locales nacionales e históricos de la regi&oacute;n de Santa Mar&iacute;a Ecatepec, Oaxaca.
              </div>
            </motion.div>
          )}

        </div>
      </div>
    </section>
  );
}
