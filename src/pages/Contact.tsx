import { motion, AnimatePresence } from "framer-motion";
import { config } from "@/config";
import { SEO } from "@/components/ui/SEO";
import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Instagram, Linkedin, Pin as Pinterest, ArrowRight, Check, ChevronRight, ChevronLeft } from "lucide-react";
import Cal, { getCalApi } from "@calcom/embed-react";

const schema = z.object({
  name: z.string().min(2, "Por favor, ingresa tu nombre"),
  email: z.string().email("Correo electrónico inválido"),
  phone: z.string().min(8, "Ingresa un número válido"),
  projectType: z.string().min(1, "Selecciona un tipo de proyecto"),
  budget: z.string().min(1, "Selecciona un rango de inversión"),
  message: z.string().optional(),
});

type FormData = z.infer<typeof schema>;

export function Contact() {
  const { branding, dynamicContent } = config;
  const { contact_page } = dynamicContent;
  const { hero, scheduling, info } = contact_page;
  const [step, setStep] = useState(1);

  const { register, handleSubmit, formState: { errors, isSubmitting }, setValue, watch } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      projectType: "",
      budget: "",
    }
  });

  useEffect(() => {
    (async function () {
      const cal = await getCalApi({"namespace":"30min"});
      cal("ui", {"theme":"dark","cssVarsPerTheme":{"dark":{"cal-brand":"#d4af37"},"light":{"cal-brand":"#d4af37"}},"hideEventTypeDetails":false,"layout":"month_view"});
    })();
  }, []);

  const selectedType = watch("projectType");
  const selectedBudget = watch("budget");

  const onSubmit = async (data: FormData) => {
    // Simulamos envío y redirección a WhatsApp para mayor conversión inmediata
    const text = `Hola! Soy ${data.name}. Busco un proyecto ${data.projectType} con inversión ${data.budget}. Mi correo es ${data.email}.`;
    const url = `https://wa.me/${branding.phone.replace(/[^0-9]/g, '')}?text=${encodeURIComponent(text)}`;
    window.open(url, '_blank');
  };

  const socialIcons: Record<string, any> = {
    instagram: Instagram,
    linkedin: Linkedin,
    pinterest: Pinterest
  };

  const nextStep = () => setStep(s => s + 1);
  const prevStep = () => setStep(s => s - 1);

  return (
    <main className="pt-24 min-h-screen bg-[#0A0A0A] selection:bg-primary selection:text-black">
      <SEO 
        title="Contacto | JHS Arquitectos" 
        description="Frictionless Booking: Agendá tu llamada técnica y pre-calificá tu proyecto arquitectónico en segundos."
      />

      {/* Hero Section */}
      <section className="relative py-20 px-6 border-b border-white/5 overflow-hidden">
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px] -mr-64 -mt-64" />
        <div className="container mx-auto relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl"
          >
            <span className="text-primary font-mono text-xs tracking-[0.5em] uppercase mb-8 block font-black">
              FRICTIONLESS BOOKING / AI-DRIVEN
            </span>
            <h1 className="text-6xl md:text-8xl font-stardom text-white mb-8 tracking-tighter leading-[0.9] uppercase">
              {hero.title.split(' ')[0]} <br />
              <span className="text-primary italic">{hero.title.split(' ').slice(1).join(' ')}</span>
            </h1>
            <p className="text-zinc-500 text-lg md:text-xl max-w-2xl font-light leading-relaxed">
                Iniciá tu camino hacia una obra de autor. Agendá directamente o completá nuestra pre-calificación inteligente.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Contact Grid */}
      <section className="container mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
          
          {/* Left Column: Form & Map */}
          <div className="space-y-12">
            
            {/* Multi-step Form */}
            <motion.div
              layout
              className="bg-zinc-900/50 border border-white/10 p-10 md:p-14 relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-white/5">
                <motion.div 
                    className="h-full bg-primary" 
                    initial={{ width: "33.33%" }}
                    animate={{ width: `${(step / 3) * 100}%` }}
                />
              </div>

              <div className="mb-12 flex justify-between items-center">
                <div>
                    <h3 className="text-2xl font-stardom text-white uppercase tracking-tight">Pre-calificación</h3>
                    <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest mt-1">Paso {step} de 3</p>
                </div>
                {step > 1 && (
                    <button onClick={prevStep} className="text-zinc-500 hover:text-white transition-colors flex items-center gap-2 text-[10px] font-mono uppercase tracking-widest">
                        <ChevronLeft className="w-4 h-4" /> Volver
                    </button>
                )}
              </div>

              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <label className="text-sm text-zinc-400 uppercase tracking-widest block mb-4">¿Qué tipo de espacio buscás crear?</label>
                    <div className="grid grid-cols-1 gap-4">
                      {["Residencial", "Comercial", "Corporativo"].map((type) => (
                        <button
                          key={type}
                          onClick={() => { setValue("projectType", type); nextStep(); }}
                          className={`w-full p-6 text-left border transition-all duration-500 flex justify-between items-center group ${selectedType === type ? "border-primary bg-primary/5 text-primary" : "border-white/5 bg-white/5 text-zinc-500 hover:border-white/20"}`}
                        >
                          <span className="font-stardom text-xl uppercase tracking-tight">{type}</span>
                          <ArrowRight className={`w-4 h-4 transition-transform ${selectedType === type ? "translate-x-0" : "-translate-x-2 opacity-0 group-hover:translate-x-0 group-hover:opacity-100"}`} />
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <label className="text-sm text-zinc-400 uppercase tracking-widest block mb-4">Rango estimado de inversión</label>
                    <div className="grid grid-cols-1 gap-4">
                      {["USD 50k - 150k", "USD 150k - 300k", "USD 300k+", "A definir en consultoría"].map((range) => (
                        <button
                          key={range}
                          onClick={() => { setValue("budget", range); nextStep(); }}
                          className={`w-full p-6 text-left border transition-all duration-500 flex justify-between items-center group ${selectedBudget === range ? "border-primary bg-primary/5 text-primary" : "border-white/5 bg-white/5 text-zinc-500 hover:border-white/20"}`}
                        >
                          <span className="font-stardom text-xl uppercase tracking-tight">{range}</span>
                          <Check className={`w-4 h-4 ${selectedBudget === range ? "opacity-100" : "opacity-0"}`} />
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.form
                    key="step3"
                    onSubmit={handleSubmit(onSubmit)}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-8"
                  >
                    <div className="space-y-6">
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Nombre Completo</label>
                        <input {...register("name")} className="w-full bg-transparent border-b border-white/10 py-4 focus:border-primary outline-none transition-colors text-white" />
                        {errors.name && <p className="text-[10px] text-red-500 uppercase mt-1">{errors.name.message}</p>}
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">Email Corporativo</label>
                        <input {...register("email")} className="w-full bg-transparent border-b border-white/10 py-4 focus:border-primary outline-none transition-colors text-white" />
                        {errors.email && <p className="text-[10px] text-red-500 uppercase mt-1">{errors.email.message}</p>}
                      </div>
                      <div className="space-y-1">
                        <label className="text-[10px] font-mono text-zinc-600 uppercase tracking-widest">WhatsApp</label>
                        <input {...register("phone")} className="w-full bg-transparent border-b border-white/10 py-4 focus:border-primary outline-none transition-colors text-white" />
                        {errors.phone && <p className="text-[10px] text-red-500 uppercase mt-1">{errors.phone.message}</p>}
                      </div>
                    </div>
                    <Button 
                        disabled={isSubmitting}
                        className="w-full h-20 bg-primary text-black hover:bg-white rounded-none uppercase font-black tracking-widest text-[10px] transition-all"
                    >
                        {isSubmitting ? "Autenticando..." : "Finalizar & Recibir Dossier"}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </motion.div>

            {/* Dark Map with Pins */}
            <div className="space-y-8">
                <div className="flex items-center gap-4 text-primary">
                  <MapPin className="w-5 h-5" />
                  <span className="text-[10px] font-mono uppercase tracking-[0.3em] font-black italic">Prueba de Exclusividad ( recoleta / palermo )</span>
                </div>
                <div className="relative aspect-video w-full border border-white/10 grayscale contrast-125 brightness-50 hover:grayscale-0 hover:brightness-100 transition-all duration-1000 overflow-hidden">
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.444!2d-58.391!3d-34.593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDM1JzM0LjkiUyA1OMKwMjMnMjkuOCJX!5e0!3m2!1ses!2sar!4v1713130000000!5m2!1ses!2sar"
                        width="100%" 
                        height="100%" 
                        style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) brightness(95%) contrast(90%)' }} 
                        allowFullScreen 
                        loading="lazy" 
                    />
                    {/* Custom Pins Overlay (Mockup) */}
                    <div className="absolute inset-0 pointer-events-none">
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                            <div className="w-4 h-4 bg-primary rounded-full animate-ping opacity-75" />
                            <div className="w-3 h-3 bg-primary rounded-full absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-black" />
                        </div>
                        <div className="absolute top-1/3 left-1/4">
                            <div className="w-2 h-2 bg-primary/40 rounded-full" />
                        </div>
                        <div className="absolute bottom-1/4 right-1/3">
                            <div className="w-2 h-2 bg-primary/40 rounded-full" />
                        </div>
                    </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-zinc-900 border-l-2 border-primary">
                        <p className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">Sede Central</p>
                        <p className="text-sm font-stardom text-white uppercase italic">Av. del Libertador 1200</p>
                    </div>
                    <div className="p-4 bg-zinc-900 border-l-2 border-zinc-800">
                        <p className="text-[8px] font-mono text-zinc-500 uppercase tracking-widest">+12 Proyectos en zona</p>
                        <p className="text-sm font-stardom text-zinc-400 uppercase">Consultar Mapa Privado</p>
                    </div>
                </div>
            </div>
          </div>

          {/* Right Column: Embedded Calendar */}
          <div className="space-y-12 h-full flex flex-col">
            <div className="bg-zinc-900 border border-white/10 p-1 bg-gradient-to-br from-primary/10 to-transparent flex-1 flex flex-col">
                <div className="p-8 border-b border-white/5 flex justify-between items-center">
                    <div>
                        <h3 className="text-xl font-stardom text-white uppercase tracking-tight">Agenda tu Discovery Call</h3>
                        <p className="text-xs text-zinc-500 italic mt-1 font-light">Reserva 15 minutos en nuestro calendario oficial.</p>
                    </div>
                    <div className="flex gap-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                        <span className="text-[8px] font-mono text-zinc-400 uppercase tracking-widest">Disponible Hoy</span>
                    </div>
                </div>
                {/* Embedded Widget */}
                <div className="flex-1 min-h-[600px] relative">
                    <Cal 
                        namespace="30min"
                        calLink="jhs-architect/consulta-inicial"
                        style={{width:"100%",height:"100%",overflow:"scroll"}}
                        config={{"layout":"month_view","useSlotsViewOnSmallScreen":"true","theme":"dark"}}
                    />
                    <div className="absolute inset-0 pointer-events-none border border-primary/20" />
                </div>
                <div className="p-6 bg-black flex items-center justify-between">
                    <span className="text-[9px] font-mono text-zinc-600 uppercase tracking-widest italic">Powered by JHS Booking v2.0</span>
                    <div className="flex gap-4">
                        <Mail className="w-3 h-3 text-zinc-700" />
                        <Linkedin className="w-3 h-3 text-zinc-700" />
                    </div>
                </div>
            </div>

            {/* Quick Contacts Footer */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-8">
                <div className="space-y-4">
                    <span className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest block">Contacto Directo</span>
                    <a href={`tel:${branding.phone}`} className="text-2xl font-stardom text-white hover:text-primary transition-colors block leading-none">{branding.phone}</a>
                    <a href={`mailto:${branding.email}`} className="text-sm text-zinc-400 border-b border-primary/20 pb-1 inline-block">{branding.email}</a>
                </div>
                <div className="flex flex-col gap-4">
                    <span className="text-[8px] font-mono text-zinc-600 uppercase tracking-widest block">Redes Destacadas</span>
                    <div className="flex gap-4">
                        {info.socials.map((social: any) => {
                            const Icon = socialIcons[social.icon] || Instagram;
                            return (
                                <a key={social.platform} href={social.url} className="w-10 h-10 border border-white/5 flex items-center justify-center text-zinc-500 hover:text-primary hover:border-primary/40 transition-all">
                                    <Icon className="w-4 h-4" />
                                </a>
                            );
                        })}
                    </div>
                </div>
            </div>
          </div>

        </div>
      </section>
    </main>
  );
}
