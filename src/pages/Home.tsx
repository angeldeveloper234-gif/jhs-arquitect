import { Hero, FeaturedWorks, Manifesto, Roadmap, Testimonials, QualificationForm, Features, BeforeAfter, LeadMagnet, BlogSection } from "@/components/sections";
import { CustomCursor } from "@/components/features/CustomCursor";
import { SEO } from "@/components/ui/SEO";
import { config } from "@/config";
import { motion } from "framer-motion";

export function Home() {
    const { branding, dynamicContent } = config;

    return (
        <main className="relative selection:bg-white selection:text-black bg-[#080808] overflow-x-hidden">
            <SEO 
                description={`${branding.name} — ${branding.slogan}. ${branding.description}`}
                keywords={`${branding.name}, arquitectura premium, diseño de interiores, proyectos 3d, buenos aires`}
            />
            
            {/* 1. HERO SECTION */}
            <Hero />

            {/* 2. EL MANIFIESTO */}
            <Manifesto />
            
            {/* 3. ÁREAS DE EXPERTISE */}
            <Features />

            {/* 4. LA EXPERIENCIA INMERSIVA (Steps + Slider Antes/Después) */}
            <BeforeAfter />

            {/* 5. PORTFOLIO DE AUTOR (Galería Curada) */}
            <FeaturedWorks />
            
            {/* 6. EL PROCESO JHS (Metodología) */}
            <Roadmap />

            {/* 7. BLOG / IDEAS */}
            <BlogSection />

            {/* 8. SIMULACIÓN DE DISEÑO (Calculadora) */}
            <LeadMagnet />

            {/* 9. RECURSOS GRATUITOS (Lead Magnet 2) */}
            <ResourcesLeadMagnet />
            
            {/* 10. PRUEBA SOCIAL (Testimonios + Press Logos) */}
            <Testimonials />
            
            {/* 11. APLICA AHORA (Formulario de Cualificación) */}
            <QualificationForm />

            <CustomCursor />
        </main>
    );
}

function ResourcesLeadMagnet() {
    return (
        <section id="resources" className="py-40 bg-[#0A0A0A] border-t border-white/5 relative overflow-hidden selection:bg-primary selection:text-black">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-32 items-center">
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="relative order-2 md:order-1"
                >
                    <div className="aspect-[4/5] bg-zinc-900 group relative overflow-hidden shadow-2xl border border-white/10">
                        <img 
                            src="https://images.unsplash.com/photo-1544457070-4cd773b4d71e?q=80&w=1000&auto=format&fit=crop" 
                            className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-all duration-1000"
                            alt="Guía 2026 JHS"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent" />
                        <div className="absolute bottom-12 left-12 right-12 text-center">
                            <span className="text-primary font-mono text-[8px] uppercase tracking-[0.5em] mb-4 block">Reporte Exclusivo</span>
                            <h3 className="text-3xl font-stardom text-white uppercase italic leading-none">Guía 2026: <br/>Construcción sin errores</h3>
                        </div>
                    </div>
                    {/* Floating Glow */}
                    <div className="absolute -top-12 -left-12 w-32 h-32 bg-primary opacity-20 blur-[60px]" />
                </motion.div>

                <div className="order-1 md:order-2">
                    <p className="text-primary font-mono text-[10px] tracking-[0.5em] uppercase mb-8 block font-bold">Data-Driven Design</p>
                    <h2 className="text-5xl md:text-8xl font-stardom text-white leading-tight uppercase tracking-tighter mb-12">
                        Los 5 errores más <span className="italic text-primary font-bold">Costosos.</span>
                    </h2>
                    <p className="text-zinc-500 font-sans font-light text-xl leading-relaxed italic mb-16 max-w-xl">
                        Descargá nuestra "Guía 2026: Los 5 errores más costosos al construir tu casa y cómo evitarlos". 
                        Información técnica y financiera valiosa para tu próximo proyecto.
                    </p>

                    <form className="space-y-8 max-w-md" onSubmit={(e) => { e.preventDefault(); alert("Enlace de descarga enviado a su email."); }}>
                        <InputField label="Nombre" placeholder="Tu nombre..." />
                        <InputField label="Email Corporativo/Personal" placeholder="tu@email.com" type="email" />
                        <button 
                            className="w-full py-8 bg-white text-black font-sans text-[10px] uppercase tracking-[0.4em] font-black hover:bg-primary transition-all duration-700 mt-8"
                        >
                            Descargar Ahora
                        </button>
                    </form>
                </div>
            </div>
        </section>
    );
}

const InputField = ({ label, placeholder, type = "text" }: any) => (
    <div className="relative group">
        <label className="text-[9px] tracking-[0.3em] text-zinc-600 uppercase font-mono mb-4 block group-focus-within:text-primary transition-colors">{label}</label>
        <input
            type={type}
            placeholder={placeholder}
            className="w-full bg-transparent border-b border-white/5 p-4 focus:border-primary outline-none text-white transition-all duration-700 font-sans text-lg placeholder:text-white/10"
        />
    </div>
);