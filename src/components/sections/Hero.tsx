import React from 'react';
import { motion } from 'framer-motion';
import { config } from '@/config';

export const Hero = () => {
  const { branding, dynamicContent } = config;
  const { section_details } = dynamicContent;
  const { Hero: heroData } = section_details;

  return (
    <section className="relative min-h-[100vh] flex items-center justify-center overflow-hidden bg-black selection-primary">
      {/* Dynamic Background Image - High-end Modern Home */}
      <div className="absolute inset-0 z-0">
        <motion.div 
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 0.6 }}
            transition={{ duration: 2, ease: "easeOut" }}
            className="w-full h-full"
        >
            <img 
                src="/images/modern-house.jpg" 
                alt="Modern Architecture" 
                className="w-full h-full object-cover"
            />
        </motion.div>
        
        {/* Fine Architectural Grid Overlay */}
        <div className="absolute inset-0 arch-grid pointer-events-none opacity-40" />

        {/* Cinematic Gradient Vignette */}
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-transparent to-black/80 md:block hidden" />
      </div>

      <div className="container mx-auto px-6 relative z-10 pt-40 pb-60">
        <div className="max-w-6xl mx-auto text-center md:text-left">
          {/* Micro-text - Buenos Aires Location */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 1 }}
            className="flex items-center justify-center md:justify-start gap-4 mb-10"
          >
            <span className="w-8 h-px bg-primary block" />
            <span className="text-white font-mono text-[10px] uppercase tracking-[0.6em] font-bold">
                SEDE CENTRAL — BUENOS AIRES
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.2, ease: "easeOut", delay: 0.2 }}
            className="text-white leading-[0.85] uppercase mb-16 tracking-tighter"
          >
            <span className="text-huge-clamped block font-stardom">
                Proyectamos <br /> tu <span className="text-primary italic font-bold">Futuro.</span>
            </span>
            <span className="text-[clamp(1.5rem,4vw,4rem)] block mt-4 font-sans font-light tracking-[0.2em] italic opacity-80 decoration-primary/30">
                Construimos tu realidad.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="text-zinc-400 font-sans font-light text-sub-clamped max-w-xl mb-20 leading-relaxed italic mx-auto md:mx-0"
          >
            En JHS Arquitectos fusionamos diseño innovador, funcionalidad y vanguardia para crear espacios que inspiran tu día a día.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 1 }}
            className="flex flex-col sm:flex-row items-center gap-10"
          >
            <a 
              href="#projects" 
              className="group relative px-12 py-6 bg-primary text-black font-sans text-[10px] uppercase tracking-[0.4em] font-black hover:bg-white transition-all transform hover:-translate-y-1 block w-full sm:w-auto text-center"
            >
              Ver Nuestros Proyectos
              <span className="absolute inset-0 border border-primary translate-x-2 translate-y-2 group-hover:translate-x-0 group-hover:translate-y-0 transition-transform -z-10" />
            </a>
            <a 
              href="#contact" 
              className="text-white font-mono text-[10px] uppercase tracking-[0.5em] hover:text-primary transition-colors flex items-center gap-4 group"
            >
              Agendar Asesoría
              <span className="w-12 h-px bg-white/20 group-hover:w-20 group-hover:bg-primary transition-all duration-700" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 3, repeat: Infinity }}
        className="absolute bottom-16 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 opacity-50"
      >
        <div className="w-px h-16 bg-gradient-to-t from-primary via-white/10 to-transparent" />
        <span className="text-[8px] font-mono uppercase tracking-[0.5em] text-white rotate-90 origin-left mt-8">Scroll</span>
      </motion.div>
    </section>
  );
};