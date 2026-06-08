import React, { useState, useEffect } from 'react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      id="navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled 
          ? 'bg-agave text-arena py-3 shadow-lg backdrop-blur-md' 
          : 'bg-transparent text-arena md:text-arena py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo Brand */}
        <a href="#hero" className="flex items-center gap-2.5 group">
          <span className="font-serif text-lg sm:text-xl font-black tracking-[0.25em] uppercase hover:text-gold-accent transition-colors duration-300">
            BEDUXE
          </span>
        </a>

        {/* Quick links */}
        <div className="hidden md:flex items-center gap-6 text-xs tracking-[0.2em] uppercase font-semibold">
          <a href="#historia" className="hover:text-gold-accent transition-colors">Nuestra Historia</a>
          <a href="#proceso" className="hover:text-gold-accent transition-colors">Proceso Artesanal</a>
          <a href="#catalogo" className="hover:text-gold-accent transition-colors">Variedades</a>
          <a href="#quiz" className="hover:text-gold-accent transition-colors">Tu Mezcal Ideal</a>
          <a href="#ubicacion" className="hover:text-gold-accent transition-colors">Ubicación</a>
          <a href="#contacto" className="hover:text-gold-accent transition-colors">Contacto</a>
        </div>

        {/* Call to Action */}
        <div className="flex items-center gap-4">
          <a 
            href="#catalogo" 
            className={`text-[10px] md:text-xs tracking-widest uppercase font-bold py-2 border rounded-full px-5 transition-all duration-300 ${
              scrolled 
                ? 'border-arena bg-arena text-agave hover:bg-gold-accent hover:border-gold-accent hover:text-arena' 
                : 'border-arena bg-arena/10 text-arena hover:bg-arena hover:text-agave'
            }`}
          >
            Colección
          </a>
        </div>
      </div>
    </nav>
  );
}
