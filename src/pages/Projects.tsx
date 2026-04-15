import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { useState } from "react";
import { config } from "@/config";
import { SEO } from "@/components/ui/SEO";

const CATEGORIES = ["ALL", "Residencial", "Comercial", "Hostelería", "Multifamiliar", "Cultural"];

export function Projects() {
    const [filter, setFilter] = useState("ALL");

    const filteredProjects = filter === "ALL" 
        ? config.projects 
        : config.projects.filter(p => p.category === filter);

    return (
        <main className="pt-32 min-h-screen bg-[#111111]">
            <SEO 
                title="Proyectos Seleccionados | JHS Arquitectos" 
                description="Explora nuestra selección curada de obras residenciales, comerciales e industriales que redefinen el lujo arquitectónico."
            />

            {/* Header Section */}
            <div className="container mx-auto px-6 mb-24">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="lg:col-span-8"
                    >
                        <span className="text-xs font-mono text-zinc-500 uppercase tracking-[0.3em] block mb-6">CURATED PORTFOLIO</span>
                        <h1 className="text-6xl md:text-8xl lg:text-9xl font-stardom text-white uppercase tracking-tighter leading-[0.85]">
                            OBRAS <br /> 
                            <span className="italic text-[#D4AF37]">SELECCIONADAS</span>
                        </h1>
                    </motion.div>
                    
                    <div className="lg:col-span-4 pb-4">
                        <p className="text-zinc-400 font-light leading-relaxed max-w-sm">
                            Nuestra arquitectura no es solo construcción; es una narrativa sobre el habitar, la luz y la permanencia. Cada proyecto es un desafío resuelto con precisión técnica.
                        </p>
                    </div>
                </div>
            </div>

            {/* Filters */}
            <div className="container mx-auto px-6 mb-16 border-y border-zinc-800/50 py-8">
                <div className="flex flex-wrap gap-x-12 gap-y-6">
                    {CATEGORIES.map((cat) => (
                        <button
                            key={cat}
                            onClick={() => setFilter(cat)}
                            className={`text-xs font-mono tracking-widest uppercase transition-all duration-300 relative group pb-1 ${
                                filter === cat ? "text-white" : "text-zinc-500 hover:text-zinc-300"
                            }`}
                        >
                            {cat}
                            {filter === cat && (
                                <motion.div 
                                    layoutId="underline"
                                    className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D4AF37]" 
                                />
                            )}
                        </button>
                    ))}
                </div>
            </div>

            {/* Projects Grid */}
            <div className="container mx-auto px-6 pb-48">
                <motion.div 
                    layout
                    className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12"
                >
                    <AnimatePresence mode="popLayout">
                        {filteredProjects.map((project, idx) => {
                            // Unique layout logic
                            const isWide = idx % 5 === 0;
                            const isTall = idx % 3 === 0 && !isWide;
                            
                            return (
                                <motion.div
                                    layout
                                    key={project.id}
                                    initial={{ opacity: 0, scale: 0.95 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    transition={{ duration: 0.5 }}
                                    className={`group flex flex-col ${
                                        isWide ? "lg:col-span-8" : isTall ? "lg:col-span-4" : "lg:col-span-6"
                                    }`}
                                >
                                    <Link to={`/projects/${project.id}`} className="block overflow-hidden relative">
                                        <div className={`overflow-hidden bg-zinc-900 mb-6 ${
                                            isWide ? "aspect-[16/9]" : isTall ? "aspect-[4/6]" : "aspect-[4/5]"
                                        }`}>
                                            <img 
                                                src={project.image} 
                                                alt={project.title}
                                                className="w-full h-full object-cover grayscale brightness-75 group-hover:grayscale-0 group-hover:brightness-100 group-hover:scale-105 transition-all duration-1000 ease-out"
                                            />
                                        </div>
                                        
                                        <div className="flex justify-between items-start pt-4 border-t border-zinc-800/30">
                                            <div>
                                                <h3 className="text-2xl font-stardom text-white uppercase tracking-tight group-hover:text-[#D4AF37] transition-colors duration-300">{project.title}</h3>
                                                <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mt-2">{project.location}</p>
                                            </div>
                                            <div className="text-right">
                                                <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest">{project.category}</span>
                                                <p className="text-[10px] font-mono text-zinc-500 mt-2">{project.year}</p>
                                            </div>
                                        </div>
                                    </Link>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </motion.div>
            </div>
        </main>
    );
}
