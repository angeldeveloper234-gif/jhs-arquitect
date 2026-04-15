import { config } from '@/config';
import { motion } from 'framer-motion';

export function Testimonials() {
    const testimonials = config.dynamicContent.section_details.Testimonials;

    return (
        <section className="py-40 bg-white text-black relative selection:bg-black selection:text-white">
            <div className="container mx-auto px-6 relative z-10">
                <div className="text-center mb-32">
                    <p className="text-primary font-mono text-[10px] tracking-[0.5em] uppercase mb-8 block font-bold">Prueba Social</p>
                    <h2 className="text-5xl md:text-8xl font-stardom text-black leading-none uppercase tracking-tighter italic">
                        Client <span className="font-bold not-italic">Feedback.</span>
                    </h2>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-black/5 border border-black/5 max-w-6xl mx-auto">
                    {testimonials.map((t: any, i: number) => (
                        <motion.div 
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: i * 0.2 }}
                            className="p-16 md:p-24 bg-white hover:bg-zinc-50 transition-colors"
                        >
                            <span className="text-[40px] text-primary/40 font-serif leading-none mb-8 block select-none">“</span>
                            <p className="text-2xl md:text-3xl font-sans font-light leading-relaxed text-zinc-900 mb-12 italic">
                                {t.text}
                            </p>
                            <div className="flex items-center gap-6">
                                <div className="w-12 h-px bg-primary" />
                                <div className="text-left">
                                     <h4 className="text-lg font-stardom text-black uppercase tracking-widest">{t.name}</h4>
                                     <p className="text-xs font-mono text-zinc-500 uppercase tracking-widest">{t.project}</p>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Press Logos Section */}
                <div className="mt-40 pt-40 border-t border-black/5">
                    <p className="text-center text-[10px] font-mono text-zinc-400 uppercase tracking-[0.5em] mb-20">Reconocimientos de la Industria</p>
                    <div className="flex flex-wrap justify-center gap-16 md:gap-32 items-center opacity-30 grayscale saturate-0 hover:grayscale-0 hover:opacity-100 transition-all duration-1000">
                         {["AD", "ArchDaily", "Dwell", "Wallpaper*"].map((brand) => (
                             <span key={brand} className="text-3xl font-stardom font-medium text-black uppercase tracking-tighter">
                                {brand}
                             </span>
                         ))}
                    </div>
                </div>
            </div>
        </section>
    );
}