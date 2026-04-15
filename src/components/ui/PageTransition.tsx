import { useEffect, useRef, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';

const STRIPS = 7;
const STRIP_DURATION = 0.55;   // duration of each strip animation
const STRIP_STAGGER = 0.07;    // delay between each strip
const HOLD_MS = 120;           // ms to hold fully covered (content swaps here)

// Total time for all strips to fully cover: STRIP_DURATION + (STRIPS-1) * STRIP_STAGGER
const COVER_MS = (STRIP_DURATION + (STRIPS - 1) * STRIP_STAGGER) * 1000;
const REVEAL_MS = COVER_MS; // symmetric

type Phase = 'idle' | 'covering' | 'revealing';

export function PageTransition() {
    const location = useLocation();
    const [phase, setPhase] = useState<Phase>('idle');
    const prevPath = useRef<string | null>(null);
    const timers = useRef<ReturnType<typeof setTimeout>[]>([]);

    const clearAllTimers = () => {
        timers.current.forEach(clearTimeout);
        timers.current = [];
    };

    useEffect(() => {
        // Skip very first mount
        if (prevPath.current === null) {
            prevPath.current = location.pathname;
            return;
        }
        if (prevPath.current === location.pathname) return;
        prevPath.current = location.pathname;

        clearAllTimers();
        setPhase('covering');

        // After curtain is fully down → scroll & start reveal
        const t1 = setTimeout(() => {
            window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
            setPhase('revealing');
        }, COVER_MS + HOLD_MS);

        // After curtain fully retreated → idle
        const t2 = setTimeout(() => {
            setPhase('idle');
        }, COVER_MS + HOLD_MS + REVEAL_MS + 100);

        timers.current = [t1, t2];
        return () => clearAllTimers();
    }, [location.pathname]);

    if (phase === 'idle') return null;

    return (
        <div
            className="fixed inset-0 z-[9999] flex overflow-hidden pointer-events-none"
            aria-hidden="true"
        >
            {Array.from({ length: STRIPS }).map((_, i) => {
                const coverDelay  = i * STRIP_STAGGER;
                // Reveal goes right→left for asymmetric accordion feel
                const revealDelay = (STRIPS - 1 - i) * STRIP_STAGGER;

                return (
                    <motion.div
                        key={i}
                        className="flex-1 bg-[#D4AF37] origin-top relative"
                        style={{ transformOrigin: 'top' }}
                        initial={{ scaleY: 0 }}
                        animate={{
                            scaleY: phase === 'covering' ? 1 : 0,
                        }}
                        transition={{
                            duration: STRIP_DURATION,
                            delay: phase === 'covering' ? coverDelay : revealDelay,
                            ease: [0.76, 0, 0.24, 1],
                        }}
                    >
                        {/* Logo centered only on middle strip while covered */}
                        {i === Math.floor(STRIPS / 2) && phase === 'covering' && (
                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.img
                                    src="/images/favicon.jhs.png"
                                    alt="JHS"
                                    className="h-16 w-auto object-contain opacity-0"
                                    animate={{ opacity: [0, 1, 1, 0] }}
                                    transition={{ duration: (COVER_MS + HOLD_MS) / 1000, times: [0, 0.5, 0.85, 1] }}
                                />
                            </div>
                        )}
                    </motion.div>
                );
            })}
        </div>
    );
}
