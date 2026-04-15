import React, { useRef, useState, useEffect } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { config } from '@/config';

export const Manifesto = () => {
    const { dynamicContent } = config;

    // Refs
    const imageContainerRef = useRef<HTMLDivElement>(null);

    // Mobile/tablet detection (under 1024px)
    const [isMobile, setIsMobile] = useState(false);
    useEffect(() => {
        const check = () => setIsMobile(window.innerWidth < 1024);
        check();
        window.addEventListener('resize', check);
        return () => window.removeEventListener('resize', check);
    }, []);

    // Parallax via raw scroll — avoids issues with sticky/overflow parents
    const rawY = useMotionValue(0);
    const smoothY = useSpring(rawY, { stiffness: 60, damping: 18, mass: 0.5 });

    useEffect(() => {
        if (!isMobile) {
            rawY.set(0);
            return;
        }

        const handleScroll = () => {
            const el = imageContainerRef.current;
            if (!el) return;
            const rect = el.getBoundingClientRect();
            const vh = window.innerHeight;
            // offset: 0 when element center is at viewport center
            const elementCenterY = rect.top + rect.height / 2;
            const distFromCenter = (elementCenterY - vh / 2) / vh; // -1 to +1
            rawY.set(distFromCenter * -50); // ±50px range
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        handleScroll(); // compute immediately
        return () => window.removeEventListener('scroll', handleScroll);
    }, [isMobile, rawY]);

    return (
        <section id="manifesto" className="py-40 lg:py-60 bg-white relative overflow-hidden selection:bg-black selection:text-white selection-primary">
            {/* Mobile/Tablet Background Image Parallax */}
            <div className="absolute inset-0 z-0 lg:hidden overflow-hidden pointer-events-none">
                <motion.div
                    ref={imageContainerRef}
                    style={{ y: smoothY }}
                    className="absolute inset-0 h-[140%] -top-[20%]"
                >
                    <img
                        src="/images/about.jpg"
                        className="w-full h-full object-cover opacity-[0.12] grayscale"
                        alt="JHS Arquitectos"
                    />
                </motion.div>
                {/* Gradient mask to ensure text remains readable */}
                <div className="absolute inset-0 bg-gradient-to-t from-white via-white/70 to-white/30" />
            </div>

            {/* Soft Architectural Pattern */}
            <div className="absolute inset-0 arch-grid-light pointer-events-none opacity-40 md:opacity-20 translate-x-20 z-0" />

            <div className="container mx-auto px-6 relative z-10">
                <div className="grid lg:grid-cols-[1fr_2fr] gap-24 items-start">
                    {/* Left: Section Label */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 1 }}
                        className="sticky lg:top-40 flex flex-col items-center lg:items-start gap-12"
                    >
                         <div className="flex items-center gap-6 group">
                            <div className="w-12 h-px bg-black/10 group-hover:bg-primary transition-all duration-700" />
                            <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-[0.5em] font-bold group-hover:text-black transition-colors">Nuestro Manifiesto</span>
                        </div>

                        {/* Image card — Desktop Only */}
                        <div className="hidden lg:block w-40 aspect-[4/5] bg-zinc-100 shadow-2xl relative overflow-hidden group">
                            <motion.div className="absolute inset-0">
                                <img
                                    src="/images/about.jpg"
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
                                    alt="JHS Arquitectos"
                                />
                            </motion.div>
                            <span className="absolute bottom-4 left-4 text-[10px] font-mono text-white font-black uppercase tracking-[0.3em] z-10 drop-shadow-lg">since 1998</span>
                        </div>
                    </motion.div>

                    {/* Right: The Body Copy */}
                    <div className="max-w-4xl mx-auto lg:mx-0 text-center lg:text-left mt-10 lg:mt-0">
                        <motion.h2 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1.5, ease: "easeOut" }}
                            className="text-black leading-[0.9] uppercase mb-20 tracking-tighter"
                        >
                            <span className="text-title-clamped block font-stardom">
                                No hacemos <span className="italic font-bold">Casas.</span> <br/>
                                <span className="text-zinc-600 lg:text-zinc-300">Diseñamos formas de </span> <span className="italic text-primary font-bold">Vivir.</span>
                            </span>
                        </motion.h2>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.3 }}
                            className="text-2xl md:text-offset text-zinc-900 lg:text-zinc-800 font-sans font-light leading-relaxed italic decoration-primary/20 decoration-2"
                        >
                            "En JHS Arquitectos fusionamos diseño innovador, funcionalidad y vanguardia para crear espacios que inspiran tu día a día."
                        </motion.p>

                        <div className="mt-24 grid sm:grid-cols-2 gap-12 text-left">
                            <div className="space-y-4 border-l border-primary/20 pl-8">
                                <span className="text-[10px] font-mono text-zinc-600 lg:text-zinc-500 uppercase tracking-widest block font-bold">Visión Estructural</span>
                                <p className="text-zinc-700 lg:text-zinc-600 font-sans font-light leading-relaxed italic">Cada viga, cada muro y cada haz de luz es una decisión consciente al servicio de tu bienestar.</p>
                            </div>
                            <div className="space-y-4 border-l border-primary/20 pl-8">
                                <span className="text-[10px] font-mono text-zinc-600 lg:text-zinc-500 uppercase tracking-widest block font-bold">Vanguardia Viva</span>
                                <p className="text-zinc-700 lg:text-zinc-600 font-sans font-light leading-relaxed italic">Integramos tecnologías invisibles para una vida más simple, humana y sofisticada.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

