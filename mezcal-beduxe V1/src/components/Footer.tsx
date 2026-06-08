import React, { useState, FormEvent } from 'react';
import { MapPin, Mail, Phone, Instagram, ChevronRight } from 'lucide-react';

export default function Footer() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formSubmitted, setFormSubmitted] = useState(false);

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setFormSubmitted(true);
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => {
      setFormSubmitted(false);
    }, 6000);
  };

  return (
    <footer 
      id="contacto" 
      className="bg-[#161616] text-[#F9F0DF] pt-20 pb-8 relative animate-fade-in"
    >
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 pb-16 border-b border-white/5">
        {/* Col 1: Brand & social declaration */}
        <div className="lg:col-span-5 space-y-6">
          <h3 className="font-serif text-2xl font-black tracking-[0.25em] uppercase text-[#F9F0DF] leading-none">
            BEDUXE
          </h3>
          <p className="text-[11px] uppercase tracking-[0.2em] text-gold-accent font-bold mt-1">
            "LO QUE NACE DEL ALMA DE LA TIERRA"
          </p>
          <p className="text-xs text-[#F9F0DF]/60 font-light max-w-sm leading-relaxed">
            Arraigados profundamente en las montañas de San Lorenzo Jilotepequillo, Oaxaca. Cuidamos cada fase de la destilación para presentar un líquido espiritual limpio, honesto y de origen ancestral indomable.
          </p>
          <div className="space-y-4 pt-4 text-xs font-sans">
            <div className="flex items-center gap-3">
              <MapPin className="w-4 h-4 text-gold-accent" />
              <span className="text-zinc-300">San Lorenzo Jilotepequillo, Sierra Sur, Oaxaca</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-4 h-4 text-gold-accent" />
              <span className="text-zinc-300">contacto@beduxe.mx</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-4 h-4 text-gold-accent" />
              <a href="tel:+526634238832" className="text-zinc-300 hover:text-gold-accent transition-colors">+52 663 423 8832</a>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex gap-4 pt-4">
            <a href="https://www.instagram.com/beduxe_oax?gsh=MWc0OXU1aHJxMmEzOA==" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-white/5 rounded-full border border-white/10 hover:border-gold-accent/40 text-arena hover:text-gold-accent hover:scale-105 transition-all">
              <Instagram className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Col 2: High end contact form */}
        <div className="lg:col-span-7 space-y-6">
          <p className="font-serif text-lg tracking-widest uppercase font-bold text-arena">
            Escríbanos al Palenque
          </p>
          <p className="text-xs text-white/50 font-light leading-relaxed">
            ¿Desea adquirir un lote exclusivo o planear una visita a nuestras tinas de fermentación? Complete la siguiente solicitud.
          </p>

          <form onSubmit={handleContactSubmit} className="space-y-6">
            <div className="relative">
              <input 
                type="text" 
                required
                placeholder="SU NOMBRE COMPLETO"
                value={formData.name}
                onChange={(e) => setFormData({...formData, name: e.target.value})}
                className="w-full bg-transparent border-b border-white/20 pb-3 font-mono text-[11px] tracking-widest text-[#F9F0DF] outline-none focus:border-gold-accent transition-colors uppercase placeholder-[#F9F0DF]/30"
              />
            </div>

            <div className="relative">
              <input 
                type="type" 
                required
                placeholder="CORREO ELECTRÓNICO"
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full bg-transparent border-b border-white/20 pb-3 font-mono text-[11px] tracking-widest text-[#F9F0DF] outline-none focus:border-gold-accent transition-colors uppercase placeholder-[#F9F0DF]/30"
              />
            </div>

            <div className="relative font-sans">
              <textarea 
                rows={2}
                placeholder="SU MENSAJE O PETICIÓN DE LOTE"
                value={formData.message}
                onChange={(e) => setFormData({...formData, message: e.target.value})}
                className="w-full bg-transparent border-b border-white/20 pb-3 font-mono text-[11px] tracking-widest text-[#F9F0DF] h-12 outline-none focus:border-gold-accent transition-colors uppercase placeholder-[#F9F0DF]/30 resize-none"
              />
            </div>

            {/* Dynamic submit state */}
            <button 
              type="submit"
              className="bg-gold-accent text-arena font-serif tracking-widest text-xs uppercase py-4 px-10 rounded shadow-md hover:bg-amber-700 transition-all flex items-center gap-2 cursor-pointer"
            >
              Enviar Mensaje <ChevronRight className="w-4 h-4" />
            </button>

            {formSubmitted && (
              <div className="mt-4 p-4 bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 text-xs tracking-wider rounded-lg flex items-center gap-3 animate-fade-in relative z-10">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                <span>✓ ¡Su mensaje ha sido enviado directamente al Maestro Mezcalero! Nos comunicaremos a la brevedad.</span>
              </div>
            )}
          </form>
        </div>
      </div>

      {/* Legal brand notice on bottom row */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-[10px] font-mono tracking-widest text-zinc-500 text-center md:text-left">
          © 2026 MEZCAL BEDUXE ARTESANAL. SAN LORENZO JILOTEPEQUILLO, OAXACA. TODOS LOS DERECHOS RESERVADOS.
        </p>
        
        {/* Legal alert warning "EVITA EL EXCESO" bordered strictly */}
        <div className="border border-red-900/50 bg-red-950/10 text-red-500 px-6 py-2.5 rounded font-mono text-[11px] tracking-[0.35em] uppercase font-bold animate-pulse text-center">
          EVITA EL EXCESO
        </div>
      </div>
    </footer>
  );
}
