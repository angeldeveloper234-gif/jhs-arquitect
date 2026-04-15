import { motion } from "framer-motion";
import { config } from "@/config";
import { SEO } from "@/components/ui/SEO";
import { BlogSection } from "@/components/sections/BlogSection";
import { ArrowUpRight } from "lucide-react";

export function Blog() {
    const { blog } = config.dynamicContent;

    return (
        <main className="min-h-screen bg-[#080808] pt-40 selection:bg-primary selection:text-black">
            <SEO 
                title="Blog / Ideas — JHS Arquitectos" 
                description="Exploramos la intersección entre diseño, tecnología y sostenibilidad. Artículos y reflexiones de nuestro estudio de arquitectura."
            />

            <section className="container mx-auto px-6 mb-32">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="max-w-4xl"
                >
                    <span className="text-primary font-mono text-xs tracking-[0.5em] uppercase mb-8 block font-black">
                        PENSAMIENTO ARQUITECTÓNICO
                    </span>
                    <h1 className="text-6xl md:text-[10vw] font-stardom text-white mb-12 tracking-tighter leading-[0.8] uppercase">
                        IDEAS / <br /> <span className="text-white/20 italic">BLOG</span>
                    </h1>
                    <p className="text-zinc-500 text-lg md:text-xl max-w-2xl font-light leading-relaxed">
                        Nuestra visión sobre el futuro del habitar, la innovación material y los desafíos de la arquitectura contemporánea.
                    </p>
                </motion.div>
            </section>

            <BlogSection />

            <section className="container mx-auto px-6 py-40 border-t border-white/5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-20 items-center">
                    <div>
                        <h2 className="text-4xl font-stardom text-white uppercase tracking-tighter leading-none mb-8">
                            ¿Querés recibir <br /> <span className="italic">Insights</span> exclusivos?
                        </h2>
                        <p className="text-zinc-500 font-light mb-12 max-w-md">
                            Suscribite a nuestro newsletter trimestral con reportes sobre costos de construcción, tendencias y proyectos secretos.
                        </p>
                        <form className="flex gap-4 border-b border-white/10 pb-4 max-w-md" onSubmit={(e) => e.preventDefault()}>
                            <input 
                                type="email" 
                                placeholder="tu@email.com" 
                                className="bg-transparent text-white outline-none flex-1 font-mono text-xs uppercase" 
                            />
                            <button className="text-primary font-black font-mono text-[10px] uppercase tracking-widest flex items-center gap-2">
                                Suscribirme <ArrowUpRight className="w-3 h-3" />
                            </button>
                        </form>
                    </div>
                    <div className="aspect-video bg-zinc-900 overflow-hidden border border-white/5 grayscale">
                        <img 
                            src="https://images.unsplash.com/photo-1541829070764-84a7d30dee3f?q=80&w=1200" 
                            className="w-full h-full object-cover opacity-30"
                            alt="estudio"
                        />
                    </div>
                </div>
            </section>
        </main>
    );
}
