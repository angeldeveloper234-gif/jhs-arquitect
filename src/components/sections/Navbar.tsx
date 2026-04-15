import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { config } from '@/config';
import { Link, useLocation } from 'react-router-dom';

export const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    const { branding, navigation } = config;

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close menu when route changes
    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location.pathname]);

    return (
        <header 
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-1000 ${
                scrolled ? 'py-4 glass-dark' : 'py-10 bg-transparent'
            }`}
        >
            <div className="container mx-auto px-6">
                <nav className="flex items-center justify-between">
                    {/* Logo - Image */}
                    <Link 
                        to="/" 
                        className="group flex flex-col items-start"
                    >
                        <img 
                            src="/images/favicon.jhs.png" 
                            alt={branding.name}
                            className="h-10 md:h-12 w-auto object-contain"
                        />
                        <span className="block h-px w-0 group-hover:w-full bg-primary transition-all duration-1000" />
                    </Link>

                    {/* Desktop Navigation */}
                    <ul className="hidden lg:flex items-center gap-12">
                        {navigation.map((link) => (
                            <li key={link.href}>
                                <Link 
                                    to={link.href} 
                                    className="text-[10px] font-mono text-white/60 hover:text-primary transition-colors uppercase tracking-[0.4em] leading-none"
                                >
                                    {link.label}
                                </Link>
                            </li>
                        ))}
                        <li>
                            <Link 
                                to={branding.cta_link}
                                className="px-8 py-4 bg-primary text-black font-sans text-[10px] uppercase tracking-[0.4em] font-black hover:bg-white transition-all transform hover:-translate-y-1 block"
                            >
                                {branding.cta_text}
                            </Link>
                        </li>
                    </ul>

                    {/* Mobile Toggle */}
                    <button 
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="lg:hidden w-12 h-12 flex flex-col items-center justify-center gap-1.5 group"
                    >
                        <span className={`w-8 h-px bg-white transition-all duration-700 ${mobileMenuOpen ? 'rotate-45 translate-y-2 bg-primary' : ''}`} />
                        <span className={`w-8 h-px bg-white transition-all duration-700 ${mobileMenuOpen ? 'opacity-0' : 'opacity-100'}`} />
                        <span className={`w-8 h-px bg-white transition-all duration-700 ${mobileMenuOpen ? '-rotate-45 -translate-y-2 bg-primary' : ''}`} />
                    </button>
                </nav>
            </div>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: '100vh' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="fixed inset-0 z-40 bg-[#080808] flex flex-col p-12 lg:hidden pt-40"
                    >
                         <div className="absolute inset-0 arch-grid pointer-events-none opacity-20" />

                        {/* X Close button */}
                        <button
                            onClick={() => setMobileMenuOpen(false)}
                            className="absolute top-6 right-6 z-50 w-12 h-12 flex items-center justify-center group"
                            aria-label="Cerrar menú"
                        >
                            <span className="relative w-7 h-7">
                                <span className="absolute inset-0 flex items-center justify-center">
                                    <span className="block w-full h-px bg-white rotate-45 group-hover:bg-primary transition-colors duration-300" />
                                </span>
                                <span className="absolute inset-0 flex items-center justify-center">
                                    <span className="block w-full h-px bg-white -rotate-45 group-hover:bg-primary transition-colors duration-300" />
                                </span>
                            </span>
                        </button>
                        
                        <div className="flex flex-col gap-12 relative z-10">
                            {navigation.map((link, i) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, x: -20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    transition={{ delay: i * 0.1 }}
                                >
                                    <Link 
                                        to={link.href}
                                        className="text-4xl md:text-6xl font-stardom text-white uppercase tracking-tighter hover:italic hover:text-primary transition-all duration-700 block"
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            ))}
                            <Link 
                                to={branding.cta_link}
                                className="mt-20 py-10 bg-primary text-black font-sans text-[10px] uppercase tracking-[0.5em] font-black text-center"
                            >
                                {branding.cta_text}
                            </Link>
                        </div>

                        <div className="mt-auto border-t border-white/5 pt-12 flex flex-col gap-4 relative z-10">
                            <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">{config.dynamicContent.city}</span>
                            <span className="text-white font-sans text-xl italic font-light">{branding.email}</span>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

        </header>
    );
};
