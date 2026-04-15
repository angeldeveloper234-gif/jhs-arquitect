import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const HOLD_DURATION = 1600; // ms to show logo before exit
const EXIT_DURATION = 0.7;  // seconds for curtain to slide up

export function LoadingScreen() {
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setVisible(false);
        }, HOLD_DURATION);

        return () => clearTimeout(timer);
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.div
                    key="loading"
                    className="fixed inset-0 z-[99999] bg-[#080808] flex flex-col items-center justify-center overflow-hidden"
                    initial={{ y: 0 }}
                    exit={{
                        y: '-100%',
                        transition: { duration: EXIT_DURATION, ease: [0.76, 0, 0.24, 1] },
                    }}
                >
                    {/* Subtle architectural grid */}
                    <div className="absolute inset-0 arch-grid opacity-10 pointer-events-none" />

                    {/* Logo */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.85 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="flex flex-col items-center gap-8 relative z-10"
                    >
                        <img
                            src="/images/favicon.jhs.png"
                            alt="JHS Arquitectos"
                            className="h-16 md:h-20 w-auto object-contain"
                        />

                        {/* Expanding gold line */}
                        <div className="relative flex items-center justify-center w-64">
                            <motion.div
                                className="h-px bg-[#D4AF37] absolute"
                                initial={{ width: 0 }}
                                animate={{ width: '100%' }}
                                transition={{ duration: 0.9, delay: 0.4, ease: [0.76, 0, 0.24, 1] }}
                            />
                            {/* Left dot */}
                            <motion.div
                                className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] absolute left-0"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.4 }}
                            />
                            {/* Right dot */}
                            <motion.div
                                className="w-1.5 h-1.5 rounded-full bg-[#D4AF37] absolute right-0"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 1.2 }}
                            />
                        </div>

                        {/* Studio label */}
                        <motion.span
                            className="text-[9px] font-mono text-white/30 uppercase tracking-[0.6em] font-bold"
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.9 }}
                        >
                            Buenos Aires · Arquitectura de Autor
                        </motion.span>
                    </motion.div>

                    {/* Corner coordinates — architectural detail */}
                    <motion.span
                        className="absolute bottom-8 left-8 text-[8px] font-mono text-white/10 uppercase tracking-widest"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                    >
                        34°36′S 58°22′W
                    </motion.span>
                    <motion.span
                        className="absolute bottom-8 right-8 text-[8px] font-mono text-white/10 uppercase tracking-widest"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.6 }}
                    >
                        EST. 2012
                    </motion.span>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
