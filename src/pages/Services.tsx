import { motion } from "framer-motion";
import { config } from "@/config";
import { SEO } from "@/components/ui/SEO";
import { Check, ArrowRight, Quote } from "lucide-react";

export function Services() {
    const { branding, dynamicContent } = config;
    const { services_page, section_details } = dynamicContent;

    return (
        <main className="min-h-screen bg-black selection:bg-primary selection:text-black pt-20">
            <SEO 
                title="Servicios — Inversión Espacial" 
                description={services_page.hero.subtitle}
            />

            {/* SECTION 01: HERO */}
            <section className="relative py-40 border-b border-white/5 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full opacity-20 pointer-events-none">
                    <div className="absolute inset-0 grid-bg" />
                </div>
                
                <div className="container mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                    >
                        <span className="text-[10px] font-mono text-primary uppercase tracking-[0.8em] block mb-8 font-black">SOLUCIONES TÉCNICAS</span>
                        <h1 className="text-6xl md:text-[10vw] font-stardom text-white uppercase tracking-tighter leading-[0.8] mb-12">
                            {services_page.hero.title.split(' ')[0]} <br />
                            <span className="text-white/20 italic">{services_page.hero.title.split(' ').slice(1).join(' ')}</span>
                        </h1>
                        <p className="text-xl md:text-3xl text-zinc-400 font-light max-w-2xl leading-relaxed mb-16">
                            {services_page.hero.subtitle}
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* SECTION 02: PACKAGES */}
            <section className="py-40 bg-[#0A0A0A]">
                <div className="container mx-auto px-6">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                        {services_page.packages.map((pkg, idx) => (
                            <motion.div
                                key={pkg.id}
                                initial={{ opacity: 0, y: 40 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2 }}
                                className="group bg-zinc-900/40 border border-white/5 p-8 md:p-12 relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 p-8 opacity-5 group-hover:opacity-10 transition-opacity">
                                    <span className="text-[12vw] font-stardom font-black text-white">0{idx + 1}</span>
                                </div>

                                <div className="relative z-10">
                                    <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                                        <div>
                                            <h3 className="text-3xl md:text-5xl font-stardom text-white uppercase tracking-tighter mb-4">{pkg.title}</h3>
                                            <p className="text-zinc-500 font-light max-w-sm">{pkg.description}</p>
                                        </div>
                                        <div className="text-right">
                                            <span className="text-[10px] font-mono text-primary block mb-2 uppercase tracking-widest font-black">A PARTIR DE</span>
                                            <div className="text-4xl font-stardom text-white">${pkg.price_from} <span className="text-xs text-zinc-600 font-sans tracking-normal uppercase">USD</span></div>
                                        </div>
                                    </div>

                                    <ul className="space-y-4 mb-12">
                                        {pkg.benefits.map((benefit, bIdx) => (
                                            <li key={bIdx} className="flex items-center gap-4 text-zinc-300">
                                                <Check className="w-4 h-4 text-primary" strokeWidth={3} />
                                                <span className="text-sm font-light tracking-wide">{benefit}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    <button className="w-full group/btn relative overflow-hidden bg-white text-black py-5 uppercase font-mono text-xs tracking-[0.3em] font-bold hover:bg-primary transition-colors">
                                        <span className="relative z-10 flex items-center justify-center gap-3">
                                            {pkg.cta} <ArrowRight className="w-4 h-4" />
                                        </span>
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 03: TESTIMONIAL INTEGRATION */}
            <section className="py-40 bg-black border-y border-white/5 relative">
                <div className="container mx-auto px-6 text-center">
                    <Quote className="w-12 h-12 text-primary mx-auto mb-12 opacity-50" />
                    <motion.div
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        transition={{ duration: 1 }}
                    >
                        <p className="text-3xl md:text-5xl font-stardom text-white italic max-w-4xl mx-auto leading-tight mb-12">
                            "{section_details.Testimonials[0].text}"
                        </p>
                        <span className="text-sm font-mono text-primary uppercase tracking-[0.4em] font-black">
                            {section_details.Testimonials[0].name} — {section_details.Testimonials[0].project}
                        </span>
                    </motion.div>
                </div>
            </section>

            {/* SECTION 04: STEP BY STEP PROCESS */}
            <section className="py-60 relative">
                <div className="container mx-auto px-6">
                    <div className="mb-32 text-center md:text-left">
                        <span className="text-[10px] font-mono text-primary uppercase tracking-[0.8em] block mb-8 font-black">METODOLOGÍA</span>
                        <h2 className="text-6xl md:text-[10vw] font-stardom text-white uppercase tracking-tighter leading-[0.75]">
                            EL <span className="text-white/20 italic">CAMINO</span> <br /> HACIA LA OBRA
                        </h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-0 border-l border-white/5">
                        {services_page.process.map((step, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.1 }}
                                className="group relative pt-12 pb-12 px-8 border-r border-b border-white/5 hover:bg-zinc-900/30 transition-colors"
                            >
                                <span className="text-6xl font-stardom text-white/5 group-hover:text-primary/20 transition-colors absolute top-8 left-8 transition-all duration-700">
                                    {step.step}
                                </span>
                                <div className="relative z-10 pt-16">
                                    <h4 className="text-xl font-stardom text-white uppercase mb-6 tracking-tight group-hover:translate-x-2 transition-transform">
                                        {step.title}
                                    </h4>
                                    <p className="text-sm text-zinc-500 font-light leading-relaxed">
                                        {step.desc}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* SECTION 05: FINAL CTA */}
            <section className="py-40 bg-primary text-black text-center relative overflow-hidden">
                 <div className="absolute top-0 left-0 w-full h-full opacity-30 pointer-events-none">
                    <div className="absolute inset-0 grid-bg-dark" />
                </div>
                
                <div className="container mx-auto px-6 relative z-10">
                    <h2 className="text-5xl md:text-8xl font-stardom uppercase tracking-tighter mb-12">
                        ¿LISTO PARA <br /> <span className="italic">ELEVAR</span> TU REALIDAD?
                    </h2>
                    <p className="text-xl md:text-2xl font-light mb-16 max-w-xl mx-auto opacity-80">
                        Agenda una Sesión de Visión gratuita y descubre lo que podemos construir juntos.
                    </p>
                    <a 
                        href="/contact"
                        className="inline-block bg-black text-white px-12 py-6 text-sm font-mono font-black uppercase tracking-[0.3em] hover:scale-105 transition-transform"
                    >
                        SOLICITAR CONSULTA
                    </a>
                </div>
            </section>
        </main>
    );
}
