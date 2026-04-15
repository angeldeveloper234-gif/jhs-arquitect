import { motion } from "framer-motion";
import { config } from "@/config";
import { ArrowUpRight } from "lucide-react";

export function BlogSection() {
    const { blog } = config.dynamicContent;

    return (
        <section id="blog" className="py-60 bg-[#080808] border-t border-white/5 selection:bg-primary selection:text-black overflow-hidden">
            <div className="container mx-auto px-6">
                <div className="flex flex-col md:flex-row md:items-end justify-between mb-32 gap-8">
                    <div>
                        <span className="text-[10px] font-mono text-primary uppercase tracking-[0.8em] block mb-8 font-black">PENSAMIENTO ARQUITECTÓNICO</span>
                        <h2 className="text-6xl md:text-[10vw] font-stardom text-white uppercase tracking-tighter leading-[0.75]">
                            BLOG / <br /> <span className="text-white/20 italic">IDEAS</span>
                        </h2>
                    </div>
                    <a 
                        href="/blog"
                        className="group flex items-center gap-4 text-xs font-mono text-white/50 uppercase tracking-widest hover:text-primary transition-colors"
                    >
                        Ver todos los artículos <ArrowUpRight className="w-4 h-4" />
                    </a>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
                    {blog.map((post, idx) => (
                        <motion.a
                            key={post.id}
                            href={`/blog/${post.id}`}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: idx * 0.1, duration: 0.8 }}
                            className="group"
                        >
                            <div className="aspect-[16/10] overflow-hidden mb-12 bg-zinc-900 border border-white/5">
                                <img 
                                    src={post.image} 
                                    alt={post.title} 
                                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-1000 opacity-60 group-hover:opacity-100" 
                                />
                            </div>
                            <div className="space-y-6">
                                <span className="text-[8px] font-mono text-primary uppercase tracking-[0.5em] font-black">{post.date}</span>
                                <h3 className="text-3xl font-stardom text-white uppercase tracking-tight leading-tight group-hover:text-primary transition-colors">
                                    {post.title}
                                </h3>
                                <p className="text-zinc-500 font-light text-sm leading-relaxed max-w-sm">
                                    {post.excerpt}
                                </p>
                                <div className="flex items-center gap-4 pt-4">
                                    <div className="h-[1px] w-8 bg-white/10 group-hover:w-16 group-hover:bg-primary transition-all duration-500" />
                                    <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest">Leer más</span>
                                </div>
                            </div>
                        </motion.a>
                    ))}
                </div>
            </div>
        </section>
    );
}
