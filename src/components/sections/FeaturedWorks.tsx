import { motion, useMotionValue, useSpring } from "framer-motion";
import { Link } from "react-router-dom";
import { config } from "@/config";
import { useState } from "react";

export function FeaturedWorks() {
    const featuredProjects = config.projects.slice(0, 3);
    const [hoveredProject, setHoveredProject] = useState<string | null>(null);

    return (
        <section id="projects" className="py-60 bg-black overflow-hidden relative selection-primary">
            {/* Fine Architecture Grid Overlay */}
            <div className="absolute inset-0 arch-grid pointer-events-none opacity-20" />

            <div className="container mx-auto px-6 mb-40">
                <div className="max-w-6xl">
                    <div className="flex flex-col md:flex-row justify-between items-end gap-16">
                        <motion.h2 
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ duration: 1 }}
                            className="text-white leading-none uppercase tracking-tighter italic"
                        >
                            <span className="text-title-clamped block font-stardom">Obras que <br/> <span className="italic text-primary font-bold not-italic">Hablan por Nosotros.</span></span>
                        </motion.h2>
                        <Link 
                            to="/gallery" 
                            className="text-primary font-mono text-[10px] uppercase tracking-[0.5em] border-b border-primary/20 pb-4 mb-4 hover:border-primary transition-all duration-700 hover:tracking-[0.7em]"
                        >
                            Ver toda la galería →
                        </Link>
                    </div>
                </div>
            </div>

            <div className="space-y-64">
                {featuredProjects.map((project, idx) => (
                    <Link
                        key={project.id}
                        to={`/projects/${project.id}`}
                        onMouseEnter={() => setHoveredProject(project.title)}
                        onMouseLeave={() => setHoveredProject(null)}
                        className={`block relative group w-full ${idx % 2 === 0 ? '' : 'flex justify-end'}`}
                    >
                        <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-16 items-center">
                            <div className={`md:col-span-7 relative overflow-hidden aspect-[4/5] md:aspect-[3/2] border border-white/5 ${idx % 2 === 0 ? '' : 'md:order-2'}`}>
                                <motion.img
                                    src={project.image}
                                    alt={project.title}
                                    whileHover={{ scale: 1.05 }}
                                    transition={{ duration: 2, ease: [0.16, 1, 0.3, 1] }}
                                    className="w-full h-full object-cover grayscale brightness-50 group-hover:grayscale-0 group-hover:brightness-90 transition-all duration-1000"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60" />
                                
                                {/* Hover Label Overlay */}
                                <div className="absolute top-8 left-8 overflow-hidden">
                                     <motion.span 
                                        initial={{ y: "100%" }}
                                        whileInView={{ y: 0 }}
                                        className="text-[8px] font-mono text-white/40 uppercase tracking-[0.6em] block"
                                     >
                                        RE-ENVISAGING SPACE
                                     </motion.span>
                                </div>
                            </div>
                            
                            <div className={`md:col-span-5 ${idx % 2 === 0 ? '' : 'md:order-1 text-right'}`}>
                                <motion.div
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 1, delay: 0.3 }}
                                >
                                    <span className="text-[10px] font-mono text-primary mb-8 block uppercase tracking-[0.4em] font-bold">
                                        {project.year} — {project.location}
                                    </span>
                                    <h3 className="text-4xl md:text-7xl font-stardom text-white mb-10 tracking-tight leading-none group-hover:italic transition-all duration-700">
                                        {project.title}
                                    </h3>
                                    <p className={`text-zinc-500 font-sans font-light text-sm italic uppercase tracking-[0.2em] leading-loose mb-16 max-w-sm ${idx % 2 === 0 ? '' : 'ml-auto'}`}>
                                        {project.description}
                                    </p>
                                    <div className={`flex items-center gap-6 group-hover:gap-14 transition-all duration-1000 ${idx % 2 === 0 ? '' : 'justify-end'}`}>
                                        <div className="h-[2px] w-12 bg-primary/20 group-hover:bg-primary transition-all duration-700" />
                                        <span className="text-[10px] font-mono font-bold text-white uppercase tracking-[0.5em] group-hover:text-primary transition-colors">
                                            Explorar Proyecto
                                        </span>
                                    </div>
                                </motion.div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </section>
    );
}
