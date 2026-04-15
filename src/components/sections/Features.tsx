import React from 'react';
import { motion } from 'framer-motion';
import { config } from '@/config';

export const Features = () => {
    const expertise = config.dynamicContent.section_details.Features;

    return (
        <section id="services" className="py-60 bg-black relative selection-primary">
            {/* Soft architectural grid layer */}
            <div className="absolute inset-0 arch-grid pointer-events-none opacity-20" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-40">
                    <p className="text-primary font-mono text-[10px] tracking-[0.5em] uppercase mb-8 block font-bold">Nuestras Áreas de Expertise</p>
                    <h2 className="text-5xl md:text-[clamp(2.5rem,7vw,7rem)] font-stardom text-white italic leading-tight uppercase tracking-tighter">
                        Donde el diseño <br/> encuentra su <span className="font-bold not-italic text-primary">Esencia.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/5 border border-white/5 max-w-7xl mx-auto overflow-hidden">
                    {expertise.map((service: any, i: number) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.2, delay: i * 0.2 }}
                            className="bg-[#0A0A0A] p-16 group relative overflow-hidden group hover:bg-[#0D0D0D] transition-colors duration-700"
                        >
                            {/* Technical Drawing Line Animation */}
                            <div className="w-12 h-px bg-primary/20 group-hover:w-full group-hover:bg-primary transition-all duration-1000 mb-12" />

                            <h3 className="text-2xl md:text-3xl font-stardom text-white uppercase tracking-widest mb-10 group-hover:italic group-hover:text-primary transition-all">
                                {service.title}
                            </h3>
                            <p className="text-zinc-500 font-sans font-light text-lg leading-relaxed italic mb-12 opacity-80 group-hover:opacity-100 transition-opacity">
                                {service.text}
                            </p>

                            <div className="flex items-center gap-6 mt-auto">
                                <span className="text-[10px] font-mono text-zinc-700 uppercase tracking-widest group-hover:text-white transition-colors">Solicitar Dossier</span>
                                <div className="w-10 h-10 border border-white/10 flex items-center justify-center group-hover:border-primary transition-all">
                                    <span className="text-primary text-xs">→</span>
                                </div>
                            </div>

                            {/* Floating Decorative Elements */}
                            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 blur-[100px] pointer-events-none group-hover:bg-primary/10 transition-colors" />
                            <span className="absolute bottom-4 right-8 font-mono text-[8px] text-zinc-900 uppercase tracking-[0.5em] font-black group-hover:text-zinc-800 transition-colors">
                                Architecture Precision
                            </span>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};
