import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { config } from '@/config';

export const LeadMagnet = () => {
    const [step, setStep] = useState(1);
    const [formData, setFormData] = useState({
        type: '',
        m2: 120,
        email: ''
    });
    const [calculation, setCalculation] = useState(0);

    const data = config.dynamicContent.section_details.LeadMagnet_Calculator;

    useEffect(() => {
        const base = formData.type === 'Residencial' ? 1200 : 950;
        setCalculation(formData.m2 * base);
    }, [formData.m2, formData.type]);

    const nextStep = () => {
        if (step < 3) setStep(step + 1);
        else {
            alert(`Simulación enviada. Inversión estimada: $${calculation.toLocaleString()}`);
        }
    };

    return (
        <section id="calculator" className="py-40 bg-black relative border-t border-white/5 selection-primary">
            {/* Blueprint Grid Layer */}
            <div className="absolute inset-0 arch-grid pointer-events-none opacity-20" />

            <div className="container mx-auto px-6 grid lg:grid-cols-2 gap-32 items-center relative z-10">
                <div>
                     <p className="text-primary font-mono text-[10px] tracking-[0.5em] uppercase mb-8 block font-bold">Simulación de Diseño</p>
                    <h2 className="text-huge-clamped font-stardom text-white italic leading-tight uppercase tracking-tighter mb-12">
                        Presupuesto <br/> de <span className="font-bold not-italic">Visión.</span>
                    </h2>
                    <p className="text-zinc-500 font-sans font-light text-xl leading-relaxed italic mb-16 max-w-xl">
                        Obtenga un rango de inversión preliminar para su proyecto en menos de 1 minuto. 
                        Data-driven architecture para decisiones precisas.
                    </p>

                    <div className="flex gap-12 items-center">
                        <div className="text-left group">
                            <span className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest block font-bold mb-2 group-hover:text-primary transition-colors">Inversión Estimada</span>
                            <span className="text-4xl md:text-6xl font-stardom text-white uppercase group-hover:italic transition-all duration-1000">
                                ${calculation.toLocaleString()}
                                <span className="text-xs text-primary font-mono lowercase tracking-widest ml-4">+ Imp</span>
                            </span>
                        </div>
                    </div>
                </div>

                <div className="bg-[#0A0A0A] border border-white/5 p-12 md:p-20 relative overflow-hidden glass-dark shadow-2xl">
                    <div className="mb-16">
                        <span className="text-[10px] font-mono text-zinc-500 uppercase tracking-[0.5em] mb-4 block">Paso 0{step} de 03</span>
                        <div className="flex gap-2">
                             {[1, 2, 3].map(s => (
                                 <div key={s} className={`h-1 flex-1 transition-all duration-700 ${step >= s ? 'bg-primary' : 'bg-white/5'}`} />
                             ))}
                        </div>
                    </div>

                    <AnimatePresence mode="wait">
                        {step === 1 && (
                            <motion.div key="st1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-12">
                                <h3 className="text-2xl font-stardom text-white uppercase tracking-widest">Tipo de Obra</h3>
                                <div className="grid grid-cols-1 gap-4">
                                    {['Residencial Alta Gama', 'Oficinas & Corporativo', 'Interiorismo & Retail'].map((opt) => (
                                        <button
                                            key={opt}
                                            onClick={() => { setFormData({ ...formData, type: opt }); nextStep(); }}
                                            className="p-8 border border-white/5 text-left font-mono text-[10px] uppercase tracking-widest hover:border-primary hover:bg-primary/5 transition-all text-white/40 hover:text-white"
                                        >
                                            {opt}
                                        </button>
                                    ))}
                                </div>
                            </motion.div>
                        )}

                        {step === 2 && (
                            <motion.div key="st2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-12">
                                <h3 className="text-2xl font-stardom text-white uppercase tracking-widest">Metros Cuadrados: <span className="text-primary italic">{formData.m2}</span></h3>
                                <input 
                                    type="range" 
                                    min="50" 
                                    max="2000" 
                                    value={formData.m2} 
                                    onChange={(e) => setFormData({...formData, m2: parseInt(e.target.value)})}
                                    className="w-full h-1 bg-white/5 appearance-none cursor-pointer outline-none slider-thumb-primary accent-primary" 
                                />
                                <div className="flex justify-between font-mono text-[8px] text-zinc-700 uppercase tracking-widest">
                                    <span>50 m²</span>
                                    <span>2000 m²</span>
                                </div>
                                <button 
                                    onClick={nextStep}
                                    className="w-full py-8 bg-white/5 border border-white/10 text-white font-sans text-[10px] uppercase tracking-[0.4em] font-black hover:bg-white hover:text-black transition-all"
                                >
                                    Confirmar Superficie
                                </button>
                            </motion.div>
                        )}

                        {step === 3 && (
                            <motion.div key="st3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-12">
                                <h3 className="text-2xl font-stardom text-white uppercase tracking-widest">Reciba el Dossier</h3>
                                <div className="space-y-8">
                                     <div className="relative group">
                                        <label className="text-[9px] tracking-[0.3em] text-zinc-600 uppercase font-mono mb-4 block group-focus-within:text-primary transition-colors italic">Email para el reporte técnico</label>
                                        <input
                                            type="email"
                                            placeholder="arquitectura@vision.com"
                                            value={formData.email}
                                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                                            className="w-full bg-transparent border-b border-white/5 p-4 focus:border-primary outline-none text-white transition-all duration-700 font-sans text-lg italic pointer-events-auto"
                                        />
                                    </div>
                                    <button 
                                        onClick={nextStep}
                                        className="w-full py-8 bg-primary text-black font-sans text-[10px] uppercase tracking-[0.4em] font-black hover:bg-white transition-all transform hover:-translate-y-1"
                                    >
                                        Calcular Inversión Final
                                    </button>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </section>
    );
};
