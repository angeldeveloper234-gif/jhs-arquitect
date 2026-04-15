import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { config } from "@/config";
import { SEO } from "@/components/ui/SEO";
import { ArrowUpRight, Camera, Trophy, MessageSquare, Coffee, Quote } from "lucide-react";

export function About() {
    const { branding, dynamicContent } = config;
    const { team, awards, about_page, stats } = dynamicContent;

    // Mobile-only parallax
    const mobileImgRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress: mobileScrollY } = useScroll({
        target: mobileImgRef,
        offset: ['start end', 'end start'],
    });
    const parallaxY = useTransform(mobileScrollY, [0, 1], [-40, 40]);

    return (
        <main className="min-h-screen bg-black selection:bg-primary selection:text-black pt-20">
            <SEO 
                title="Estudio — Nuestra Filosofía" 
                description={about_page.story}
            />

            {/* SECTION 01: PERSONAL HERO / PHILOSOPHY */}
            <section className="relative py-40 bg-[#0A0A0A] overflow-hidden">
                <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
                    <img src="https://images.unsplash.com/photo-1541829070764-84a7d30dee3f?q=80&w=1400" className="w-full h-full object-cover grayscale" alt="texture" />
                </div>
                
                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="text-[10px] font-mono text-primary uppercase tracking-[0.8em] block mb-8 font-black">ESTUDIO / FILOSOFÍA</span>
                        <h1 className="text-6xl md:text-[10vw] font-stardom text-white uppercase tracking-tighter leading-[0.8] mb-16 max-w-6xl">
                            DISEÑO <br />
                            <span className="text-white/20 italic">CON</span> ALMA
                        </h1>
                    </motion.div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-end">
                        <div className="space-y-12">
                            <p className="text-2xl md:text-3xl font-light text-zinc-400 leading-relaxed max-w-xl text-balance">
                                {about_page.story}
                            </p>
                            <div className="flex gap-12 border-t border-white/5 pt-12">
                                <div>
                                    <span className="text-4xl font-stardom text-primary block">{stats.experienceYears}+</span>
                                    <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest font-black">Años de Trayectoria</span>
                                </div>
                                <div>
                                    <span className="text-4xl font-stardom text-primary block">{stats.completedProjects}</span>
                                    <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest font-black">Proyectos Ejecutados</span>
                                </div>
                            </div>
                        </div>
                        <div className="hidden md:block">
                            <motion.div
                                initial={{ rotate: 10, opacity: 0 }}
                                animate={{ rotate: -5, opacity: 1 }}
                                transition={{ duration: 2, delay: 0.5 }}
                                className="aspect-[4/3] w-full max-w-md bg-zinc-900 border-4 border-white/5 relative overflow-hidden"
                            >
                                <img 
                                    src="/images/about.jpg" 
                                    className="w-full h-full object-cover" 
                                    alt="JHS Arquitectos - Estudio"
                                />
                                <div className="absolute inset-0 p-8 flex flex-col justify-end">
                                    <span className="text-xs font-mono text-primary uppercase tracking-widest font-black mb-2">ARCHIVE // 001</span>
                                    <p className="text-[10px] text-white/50 uppercase">Sesión de bocetado preliminar — Palermo studio.</p>
                                </div>
                            </motion.div>
                        </div>
                        {/* Mobile-only parallax image — hidden on desktop */}
                        <div
                            ref={mobileImgRef}
                            className="block md:hidden mt-12 overflow-hidden rounded-none relative h-72 border border-white/5"
                        >
                            <motion.div
                                style={{ y: parallaxY }}
                                className="absolute inset-0 h-[130%] -top-[15%]"
                            >
                                <img
                                    src="/images/about.jpg"
                                    className="w-full h-full object-cover"
                                    alt="JHS Arquitectos - Estudio"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                            </motion.div>
                            <div className="absolute bottom-4 left-4 z-10">
                                <span className="text-[8px] font-mono text-primary uppercase tracking-[0.5em] font-black">ARCHIVE // 001</span>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 02: VALUES / PILLARS */}
            <section className="py-40 bg-black">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {about_page.philosophy.values.map((value, idx) => (
                            <motion.div 
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2 }}
                                className="border-l border-primary/20 pl-8 py-4"
                            >
                                <span className="text-[10px] font-mono text-zinc-600 uppercase block mb-4">PILAR {idx + 1}</span>
                                <h3 className="text-2xl font-stardom text-white uppercase tracking-tight">{value}</h3>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 03: TEAM & BEHIND THE SCENES */}
            <section className="py-60 bg-[#070707] relative overflow-hidden">
                <div className="container mx-auto px-6">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-8">
                        <div>
                            <span className="text-[10px] font-mono text-primary uppercase tracking-[0.8em] block mb-8 font-black">EL EQUIPO</span>
                            <h2 className="text-6xl md:text-[10vw] font-stardom text-white uppercase tracking-tighter leading-[0.75]">
                                ROSTROS <br /> <span className="text-white/20 italic">REALES</span>
                            </h2>
                        </div>
                        <p className="text-sm text-zinc-500 font-light max-w-sm mb-4 leading-relaxed">
                            No somos una corporación fría. Somos un grupo de obsesivos por el detalle, visitando cada obra, tocando cada material.
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
                        {team.map((member, idx) => (
                            <motion.div 
                                key={idx}
                                initial={{ opacity: 0, y: 50 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="group relative"
                            >
                                <div className="aspect-[16/9] md:aspect-[4/5] overflow-hidden bg-zinc-900 mb- aggregation-8 grayscale group-hover:grayscale-0 transition-all duration-1000 border border-white/5">
                                    <img 
                                        src={member.image} 
                                        alt={member.name} 
                                        className="w-full h-full object-cover opacity-60 group-hover:opacity-100 transition-transform duration-1000 group-hover:scale-105" 
                                    />
                                    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60" />
                                </div>
                                <div className="absolute bottom-8 left-8">
                                    <h3 className="text-3xl md:text-5xl font-stardom text-white uppercase tracking-tighter mb-2">{member.name}</h3>
                                    <div className="text-xs font-mono text-primary uppercase tracking-[0.3em] font-black">{member.role}</div>
                                </div>
                            </motion.div>
                        ))}
                    </div>

                    {/* Behind the scenes thumbnails */}
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-24">
                        {[
                            "https://lwbhsaaszlkvvxajfrzz.supabase.co/storage/v1/object/sign/Architect/escen3.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kOGYzYzFjNC0xZWVmLTQ4ZDgtYWNjNy1hNDkxNGY2MTI0MzciLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJBcmNoaXRlY3QvZXNjZW4zLmpwZyIsImlhdCI6MTc3NjIwNDcyNSwiZXhwIjoxODA3NzQwNzI1fQ.NVMeAUMesRJEZ4Nl82M9rSk9HwjsE706Rw0j05FKHRE",
                            "https://lwbhsaaszlkvvxajfrzz.supabase.co/storage/v1/object/sign/Architect/escene2.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kOGYzYzFjNC0xZWVmLTQ4ZDgtYWNjNy1hNDkxNGY2MTI0MzciLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJBcmNoaXRlY3QvZXNjZW5lMi5qcGciLCJpYXQiOjE3NzYyMDQ3MzksImV4cCI6MTgwNzc0MDczOX0.69FqZMwCGkzfQjYlBaTheRx3jmOUbnfC-gukCh4wufE",
                            "https://lwbhsaaszlkvvxajfrzz.supabase.co/storage/v1/object/sign/Architect/escene4.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kOGYzYzFjNC0xZWVmLTQ4ZDgtYWNjNy1hNDkxNGY2MTI0MzciLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJBcmNoaXRlY3QvZXNjZW5lNC5qcGciLCJpYXQiOjE3NzYyMDQ3NDcsImV4cCI6MTgwNzc0MDc0N30.qW0sZdtBji3izyRUTvR-MnahVnQkd1_plVrjnlbPyjU",
                            "https://lwbhsaaszlkvvxajfrzz.supabase.co/storage/v1/object/sign/Architect/escene1.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kOGYzYzFjNC0xZWVmLTQ4ZDgtYWNjNy1hNDkxNGY2MTI0MzciLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJBcmNoaXRlY3QvZXNjZW5lMS5qcGciLCJpYXQiOjE3NzYyMDQ3NjUsImV4cCI6MTgwNzc0MDc2NX0.GD7mLlZXCR50eqOD8x6smRwD3X1eeWDSailViWQxxoo"
                        ].map((src, i) => (
                            <div key={i} className="aspect-square bg-zinc-900 border border-white/5 grayscale hover:grayscale-0 transition-all cursor-pointer overflow-hidden">
                                <img 
                                    src={src} 
                                    className="w-full h-full object-cover opacity-30 hover:opacity-100 transition-opacity" 
                                    alt={`Behind the scenes ${i + 1}`} 
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 04: QUALIFICATIONS & AWARDS */}
            <section className="py-40 bg-black border-y border-white/5">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-20">
                        <div className="lg:col-span-1">
                            <Trophy className="w-12 h-12 text-primary mb-8" />
                            <h2 className="text-4xl font-stardom text-white uppercase tracking-tighter mb-8">
                                ESTÁNDARES <br /> <span className="italic">RATIFICADOS</span>
                            </h2>
                            <p className="text-zinc-500 font-light leading-relaxed">
                                Nuestra excelencia técnica no es una opinión; ha sido reconocida por las instituciones líderes en arquitectura y sustentabilidad.
                            </p>
                        </div>
                        <div className="lg:col-span-2 space-y-12">
                            {awards.map((award, idx) => (
                                <div key={idx} className="flex justify-between items-end border-b border-white/5 pb-8 group">
                                    <div>
                                        <span className="text-[10px] font-mono text-zinc-600 block mb-2">{award.year} — AWARD</span>
                                        <h4 className="text-2xl md:text-3xl font-stardom text-white uppercase group-hover:text-primary transition-colors">{award.title}</h4>
                                    </div>
                                    <div className="text-right">
                                        <span className="text-xs font-mono text-zinc-500 uppercase italic">{award.award}</span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* SECTION 05: INTERACTIVE Q&A (PERSONAL CHEMISTRY) */}
            <section className="py-60 bg-[#0A0A0A] relative overflow-hidden">
                <div className="absolute top-0 right-0 transform translate-x-1/2 -translate-y-1/2 opacity-5">
                    <MessageSquare className="w-[40vw] h-[40vw] text-white" />
                </div>
                
                <div className="container mx-auto px-6 relative z-10 text-center">
                    <div className="mb-32">
                        <span className="text-[10px] font-mono text-primary uppercase tracking-[0.8em] block mb-8 font-black">QUÍMICA PERSONAL</span>
                        <h2 className="text-6xl md:text-[10vw] font-stardom text-white uppercase tracking-tighter leading-[0.75]">
                            EN <span className="text-white/20 italic">SINTONÍA</span> <br /> CONTIGO
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        {about_page.qa.map((item, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="bg-zinc-900 border border-white/5 p-12 hover:border-primary/40 transition-colors group"
                            >
                                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:bg-primary/20 transition-colors">
                                    {idx === 0 ? <Camera className="w-6 h-6 text-primary" /> : idx === 1 ? <Coffee className="w-6 h-6 text-primary" /> : <Quote className="w-6 h-6 text-primary" />}
                                </div>
                                <h4 className="text-lg font-stardom text-white uppercase mb-4 tracking-tight leading-snug">
                                    {item.question}
                                </h4>
                                <div className="h-[1px] w-12 bg-primary/30 mx-auto mb-6" />
                                <p className="text-sm text-zinc-500 font-light leading-relaxed italic">
                                    "{item.answer}"
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* FINAL CTA: THE BRIDGE */}
            <section className="py-40 bg-zinc-50 text-black">
                <div className="container mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-12">
                    <h2 className="text-4xl md:text-6xl font-stardom uppercase tracking-tighter text-center md:text-left">
                        ¿HAY <span className="italic">QUÍMICA</span>? <br /> CONSTRUYAMOS ALGO.
                    </h2>
                    <a 
                        href="/contact"
                        className="group flex items-center gap-8 border-b-4 border-black pb-4 text-3xl font-stardom uppercase tracking-widest hover:gap-12 transition-all duration-500"
                    >
                        INICIAR CONEXIÓN <ArrowUpRight className="w-10 h-10 group-hover:rotate-45 transition-transform" />
                    </a>
                </div>
            </section>
        </main>
    );
}
