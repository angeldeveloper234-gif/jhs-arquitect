import React from 'react';
import { motion } from 'framer-motion';
import { config } from '@/config';

export const Roadmap = () => {
    const methodology = config.dynamicContent.section_details.Roadmap;

    return (
        <section id="methodology" className="py-60 bg-black relative selection-primary">
            {/* Fine Grid Background Layer */}
            <div className="absolute inset-0 arch-grid pointer-events-none opacity-20" />

            <div className="container mx-auto px-6 relative z-10 text-center">
                <div className="mb-40">
                    <p className="text-primary font-mono text-[10px] tracking-[0.5em] uppercase mb-8 block font-bold">Arquitectura de Procesos</p>
                    <h2 className="text-5xl md:text-8xl font-stardom text-white leading-none uppercase tracking-tighter italic">
                       De la Idea a la <span className="font-bold not-italic">Llave en Mano.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/5 border border-white/5 max-w-7xl mx-auto backdrop-blur-3xl">
                    {methodology.map((step: any, i: number) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, delay: i * 0.2 }}
                            className="p-12 md:p-16 bg-[#0A0A0A] group relative overflow-hidden text-left"
                        >
                            {/* Phase Counter */}
                            <div className="flex items-center justify-between mb-12">
                                <span className="text-[clamp(1rem,2vw,1.5rem)] font-mono text-zinc-700 tracking-widest uppercase font-black italic">PH 0{i + 1}</span>
                                <div className="w-12 h-px bg-primary/20 group-hover:bg-primary group-hover:w-20 transition-all duration-1000" />
                            </div>

                            <h3 className="text-2xl md:text-3xl font-stardom text-white uppercase tracking-widest mb-10 leading-tight">
                                {step.title}
                            </h3>
                            <p className="text-zinc-500 font-sans font-light leading-relaxed italic text-lg mb-12 opacity-80 group-hover:opacity-100 transition-opacity">
                                {step.text}
                            </p>

                            {/* Floating Architectural Background Number */}
                            <span className="absolute -bottom-8 -right-8 text-[12rem] font-stardom text-white/[0.02] font-black pointer-events-none select-none group-hover:text-primary/[0.05] transition-colors duration-1000">
                                0{i + 1}
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};