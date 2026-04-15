import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { config } from "@/config";

export function Footer() {
    const { branding } = config;

    return (
        <footer className="bg-[#050505] text-white pt-40 pb-16 border-t border-white/5 overflow-hidden selection:bg-primary selection:text-black">
            <div className="container mx-auto px-6">
                {/* CTA Flotante Final */}
                <div className="mb-40 flex justify-center">
                    <motion.a 
                        href="#apply"
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="group text-center"
                    >
                        <span className="text-zinc-600 font-mono text-[10px] tracking-[0.5em] uppercase mb-10 block group-hover:text-primary transition-colors">¿Listo para dar el primer paso?</span>
                        <h2 className="text-5xl md:text-[120px] font-stardom text-white leading-none tracking-tighter uppercase group-hover:italic transition-all duration-1000">
                            Iniciar mi <span className="text-primary italic font-bold">Proyecto.</span>
                        </h2>
                    </motion.a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-16 mb-40 border-t border-white/5 pt-24">
                    {/* Columna 1: Branding */}
                    <div className="space-y-8">
                        <Link to="/" className="block">
                            <img 
                                src="/images/favicon.jhs.png" 
                                alt={branding.name}
                                className="h-12 w-auto object-contain"
                            />
                        </Link>
                        <p className="text-zinc-500 font-sans font-light text-sm leading-relaxed max-w-xs uppercase tracking-widest italic">
                            "{branding.slogan}"
                        </p>
                    </div>

                    {/* Columna 2: Navegación */}
                    <div className="space-y-10">
                        <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.5em] block font-bold">Navegación</span>
                        <ul className="space-y-6">
                            {config.navigation.slice(0, 5).map(link => (
                                <li key={link.href}>
                                    <Link to={link.href} className="text-xs font-mono text-white/40 hover:text-primary hover:tracking-widest transition-all uppercase tracking-widest leading-none">
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Columna 3: Contacto (NAP) */}
                    <div className="space-y-10">
                        <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.5em] block font-bold">Contacto</span>
                        <div className="space-y-8 font-mono text-xs text-white/40 tracking-widest leading-loose uppercase">
                            <p>
                                Av. del Libertador 4500<br/>
                                Palermo, Buenos Aires, AR
                            </p>
                            <a href={`mailto:${branding.email}`} className="block hover:text-white transition-colors">
                                {branding.email}
                            </a>
                            <p className="hover:text-white transition-colors">{branding.phone}</p>
                        </div>
                    </div>

                    {/* Columna 4: Social */}
                    <div className="space-y-10">
                        <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-[0.5em] block font-bold">Social</span>
                        <ul className="space-y-6">
                            {["Instagram", "LinkedIn", "Behance", "ArchDaily"].map(platform => (
                                <li key={platform}>
                                    <a href="#" className="text-xs font-mono text-white/40 hover:text-primary hover:tracking-widest transition-all uppercase tracking-widest leading-none">
                                        {platform}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Línea Final */}
                <div className="flex flex-col md:flex-row justify-between items-center gap-8 border-t border-white/5 pt-16">
                    <p className="text-zinc-800 text-[9px] font-mono uppercase tracking-[0.4em]">
                        © 2026 JHS ARQUITECTOS. ARCHITECTURAL STUDIO.
                    </p>
                    <div className="flex gap-12">
                        <a href="#" className="text-zinc-800 hover:text-white text-[9px] font-mono uppercase tracking-[0.4em] transition-colors">Políticas de Privacidad</a>
                        <a href="#" className="text-zinc-800 hover:text-white text-[9px] font-mono uppercase tracking-[0.4em] transition-colors">Términos Legales</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
