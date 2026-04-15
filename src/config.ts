export const config = {
    branding: {
        name: "JHS Arquitectos",
        logo: "JHS",
        slogan: "Proyectamos tu futuro. Construimos tu realidad.",
        description: "En JHS Arquitectos fusionamos diseño innovador, funcionalidad y vanguardia para crear espacios que inspiran tu día a día.",
        location: "Sede Central — Buenos Aires",
        email: "hola@jhsarq.com",
        phone: "+54 11 1234-5678",
        whatsapp: "+541112345678",
        cta_text: "APLICA AHORA",
        cta_link: "/contact",
    },
    demoUser: {
        whatsapp: "+541112345678"
    },
    navigation: [
        { label: "INICIO", href: "/" },
        { label: "ESTUDIO", href: "/about" },
        { label: "SERVICIOS", href: "/services" },
        { label: "GALERIA", href: "/gallery" },
        { label: "PROYECTOS", href: "/projects" },
        { label: "BLOG", href: "/blog" },
        { label: "CONTACTO", href: "/contact" },
    ],
    products: [
        { id: "p1", name: "Grifería Premium Gold", price: "$240", image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?q=80&w=800", desc: "Acabado en oro mate para baños de lujo contemporáneo." },
        { id: "p2", name: "Piedra Volcánica Negra", price: "$45/m2", image: "https://images.unsplash.com/photo-1590069230002-70cc889757f5?q=80&w=800", desc: "Revestimiento natural de alta resistencia y estética minimalista." },
        { id: "p3", name: "Iluminación Dimmer Pro", price: "$180", image: "https://images.unsplash.com/photo-1565814636199-ae8133055c1c?q=80&w=800", desc: "Sistema de control lumínico inteligente para ambientes dinámicos." },
    ],
    services: [
        { id: "arq-res", title: "Arquitectura Residencial" },
        { id: "arq-com", title: "Arquitectura Comercial" },
        { id: "dir-obra", title: "Dirección de Obra" },
        { id: "int-lux", title: "Interiorismo de Lujo" },
    ],
    projects: [
        {
            id: "casa-la-canada",
            title: "Casa La Cañada",
            category: "Residencial",
            year: "2023",
            location: "Pilar, Buenos Aires",
            area: "450m2",
            description: "Una integración fluída entre el bosque y el habitar moderno.",
            image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400",
            gallery: [
                "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=1200",
                "https://images.unsplash.com/photo-1600566753190-17f0bb2a6c3e?q=80&w=1200"
            ],
            beforeAfter: {
                before: "/images/after-house-2.png",
                after: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=1400"
            },
            content: {
                context: "El terreno presentaba una densa arboleda que el cliente deseaba preservar. El desafío fue insertar una vivienda de 450m2 sin talar un solo árbol, utilizando la topografía a nuestro favor.",
                process: "Utilizamos escaneo láser 3D para mapear cada tronco. El diseño evolucionó en BIM, permitiendo voladizos estructurales que 'esquivan' la naturaleza.",
                materiality: "Piedra de voladura local, hormigón visto texturado y grandes paños de vidrio de baja emisividad para una transparencia térmica eficiente.",
                result: "Una casa que desaparece en el bosque. El impacto fue una reducción del 30% en consumo energético gracias al diseño pasivo.",
                testimonial: "Vivir aquí es como estar en un retiro constante. JHS entendió que el lujo era el silencio y los árboles.",
                credits: {
                    client: "Privado",
                    collaborators: "Ing. Struc - Paisajismo Roots",
                    timeline: "14 Meses"
                }
            }
        },
        {
            id: "oficinas-vanguard",
            title: "Vanguard Tech Hub",
            category: "Comercial",
            year: "2023",
            location: "Distrito Tecnológico, CABA",
            area: "1200m2",
            description: "Espacios de trabajo disruptivos para una cultura de innovación.",
            image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=1400",
            gallery: [
                "https://images.unsplash.com/photo-1497366811353-6870744d04b2?q=80&w=1200"
            ],
            content: {
                context: "Un antiguo depósito industrial de techos bajos. La necesidad era crear un espacio de triple altura que fomentara la colaboración espontánea.",
                process: "Perforamos la losa central para crear un atrio de luz. El modelado 3D fue vital para coordinar las instalaciones a la vista.",
                materiality: "Hierro negro, policarbonato alveolar para tamizar la luz y pisos de cemento alisado con agregados metálicos.",
                result: "El hub se convirtió en el corazón de la empresa, aumentando la productividad reportada por los empleados en un 25%.",
                testimonial: "Nuestras oficinas ahora reflejan quiénes somos: ágiles, transparentes y tecnológicamente avanzados.",
                credits: {
                    client: "Vanguard Corp",
                    collaborators: "Instalaciones MEP Pro",
                    timeline: "9 Meses"
                }
            }
        },
        {
            id: "hotel-terrazas",
            title: "Hotel Terrazas",
            category: "Hostelería",
            year: "2024",
            location: "Mendoza, Argentina",
            area: "2800m2",
            description: "Lujo vitivinícola con vistas infinitas a la Cordillera.",
            image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=1400",
            gallery: [
                "https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=1200"
            ],
            content: {
                context: "Ubicado en el corazón de un viñedo, el hotel debía ser un mirador hacia los Andes sin competir visualmente con las vides.",
                process: "Diseñamos una estructura escalonada siguiendo la pendiente. Los diagramas de flujo separan perfectamente el área de servicio de la de los huéspedes.",
                materiality: "Madera de algarrobo recuperada, revoques de tierra compactada y espejos de agua que reflejan el pico nevado.",
                result: "Un destino internacional que fue nominado a mejor proyecto hotelero boutique del año.",
                testimonial: "La arquitectura de JHS logró que el paisaje entrara a cada habitación.",
                credits: {
                    client: "Grupo Viñas",
                    collaborators: "Arq. Paisajista Solar",
                    timeline: "22 Meses"
                }
            }
        },
        {
            id: "casa-minimal",
            title: "Casa Minimal 01",
            category: "Residencial",
            year: "2022",
            location: "Nordelta, Tigre",
            area: "320m2",
            description: "Geometría pura y vacíos estratégicos.",
            image: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?q=80&w=1400",
            gallery: [],
            content: {
                context: "Un lote estrecho entre dos viviendas masivas. El desafío fue ganar privacidad sin sacrificar la iluminación interior.",
                process: "Creamos un patio interno central que actúa como un pulmón de luz y distribuidor de la vivienda.",
                materiality: "Revoque monocapa blanco, aberturas de aluminio anodizado y madera de incienso en interiores.",
                result: "Una vivienda introspectiva que funciona como un refugio de calma en un entorno urbano denso.",
                testimonial: "Es una casa que respira. Lograron privacidad donde parecía imposible.",
                credits: {
                    client: "Privado",
                    collaborators: "Constructora Nord",
                    timeline: "12 Meses"
                }
            }
        },
        {
            id: "retail-loft",
            title: "Retail Experience Loft",
            category: "Comercial",
            year: "2023",
            location: "Palermo Soho, CABA",
            area: "180m2",
            description: "Transformación de un garage en una concept store de lujo.",
            image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1400",
            content: {
                context: "Recuperar un espacio degradado y oscuro para convertirlo en una tienda de indumentaria de alta gama con área de café.",
                process: "Bocetos a mano iniciales definieron el flujo curvo que invita a recorrer toda la tienda.",
                materiality: "Mármol travertino bruto, acero inoxidable satinado y alfombras de seda tejidas a mano.",
                result: "Un punto de referencia en el barrio que aumentó el tráfico peatonal y las ventas un 40%.",
                testimonial: "JHS convirtió un galpón en una joya arquitectónica que atrae a todos.",
                credits: {
                    client: "Moda Boutique",
                    collaborators: "Lighting Studio Lux",
                    timeline: "6 Meses"
                }
            }
        },
        {
            id: "complejo-lumina",
            title: "Complejo Lumina",
            category: "Multifamiliar",
            year: "2024",
            location: "Escobar, Buenos Aires",
            area: "5400m2",
            description: "Densidad equilibrada con espacios verdes compartidos.",
            image: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?q=80&w=1400",
            content: {
                context: "El reto fue alojar 48 unidades en un lote limitado preservando una sensación de comunidad.",
                process: "Utilizamos simulaciones climáticas para asegurar que cada balcón reciba al menos 2 horas de sol en invierno.",
                materiality: "Ladrillo visto prensado, carpinterías de PVC y cubiertas verdes transitables.",
                result: "Vendido al 100% antes de finalizar la obra gracias a la calidad de los espacios comunes.",
                testimonial: "No es un edificio de departamentos, es un barrio vertical con alma.",
                credits: {
                    client: "Desarrollos L",
                    collaborators: "Estudio Paisaje Verde",
                    timeline: "24 Meses"
                }
            }
        },
        {
            id: "loft-art",
            title: "Loft Art Gallery",
            category: "Residencial",
            year: "2023",
            location: "San Telmo, CABA",
            area: "210m2",
            description: "Restauración de una casona de 1920 para un coleccionista.",
            image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1400",
            content: {
                context: "Patrimonio histórico protegido. El reto era integrar sistemas modernos (climatización, domótica) sin dañar la estructura original.",
                process: "Realizamos un relevamiento fotogramétrico para documentar cada moldura antes de intervenir.",
                materiality: "Pinotea original recuperada, bronce oxidado y microcemento.",
                result: "Una fusión perfecta entre lo histórico y lo contemporáneo, respetando el ADN de San Telmo.",
                testimonial: "Mi colección de arte nunca se vio mejor. El respeto por la historia fue impecable.",
                credits: {
                    client: "Coleccionista Privado",
                    collaborators: "Restauradores Unidos",
                    timeline: "15 Meses"
                }
            }
        },
        {
            id: "pabellon-luz",
            title: "Pabellón de la Luz",
            category: "Cultural",
            year: "2022",
            location: "Recoleta, CABA",
            area: "150m2",
            description: "Instalación efímera para la Bienal de Arquitectura.",
            image: "https://images.unsplash.com/photo-1518005020251-582c7897655d?q=80&w=1400",
            content: {
                context: "Crear un refugio sensorial en una plaza pública, utilizando únicamente materiales reciclables.",
                process: "Diseño paramétrico que maximiza la rigidez con el menor uso de material.",
                materiality: "Listones de pino, mallas de acero galvanizado y lonas de velero recuperadas.",
                result: "Más de 50,000 visitas en un mes, convirtiéndose en el hito fotográfico de la Bienal.",
                testimonial: "Una lección de cómo con pocos recursos se puede crear una atmósfera sublime.",
                credits: {
                    client: "Comité Bienal",
                    collaborators: "Parametric Design Lab",
                    timeline: "3 Meses"
                }
            }
        },
        {
            id: "skyline-bistro",
            title: "Skyline Bistro",
            category: "Comercial",
            year: "2024",
            location: "Puerto Madero, CABA",
            area: "400m2",
            description: "Gastronomía de altura con el río como protagonista.",
            image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1400",
            content: {
                context: "Piso 32 de una torre corporativa. Problemas acústicos y de viento en terrazas.",
                process: "Utilizamos software de análisis acústico para diseñar paneles absorbentes estéticos.",
                materiality: "Cuero natural, mármol verde escandinavo y cristales templados con control solar.",
                result: "Un espacio acústicamente perfecto donde la vista es el ingrediente principal.",
                testimonial: "El restaurante no solo es hermoso, se siente acústicamente confortable, algo raro en estas alturas.",
                credits: {
                    client: "Grupo Gastronómico S",
                    collaborators: "Acústica Pro",
                    timeline: "11 Meses"
                }
            }
        }
    ],
    dynamicContent: {
        city: "Buenos Aires",
        localAnchor: "Recoleta",
        stats: {
            experienceYears: 12,
            completedProjects: 85,
            awardsWon: 14,
            projectsDone: 120,
            happyClients: 95,
            m2Built: 45000
        },
        blog: [
            {
                id: "tendencias-2024",
                title: "Tendencias de Arquitectura Residencial 2024",
                excerpt: "Descubrí cómo la sostenibilidad y la tecnología están redefiniendo el lujo en el hogar.",
                date: "10 Abr, 2024",
                image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800",
                author: "Arq. Julian H. Soler"
            },
            {
                id: "espacios-hibridos",
                title: "El auge de los espacios híbridos en oficinas",
                excerpt: "Cómo diseñar entornos que fomenten la creatividad y el bienestar de los empleados.",
                date: "05 Abr, 2024",
                image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800",
                author: "Lic. Martina Valli"
            },
            {
                id: "iluminacion-natural",
                title: "Maximizando la luz natural: Claves de diseño pasivo",
                excerpt: "Estrategias arquitectónicas para reducir el consumo energético a través de la iluminación.",
                date: "28 Mar, 2024",
                image: "https://lwbhsaaszlkvvxajfrzz.supabase.co/storage/v1/object/sign/Architect/house/house1.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kOGYzYzFjNC0xZWVmLTQ4ZDgtYWNjNy1hNDkxNGY2MTI0MzciLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJBcmNoaXRlY3QvaG91c2UvaG91c2UxLmpwZyIsImlhdCI6MTc3NjIxMzA0NSwiZXhwIjoxODA3NzQ5MDQ1fQ.5Q0kXvs7_mFUIBRQKxEUyQ3irqQ9fMS3dFpehop5NUA",
                author: "Arq. Julian H. Soler"
            }
        ],
        team: [
            {
                name: "Arq. Julian H. Soler",
                role: "Fundador & Director Creativo",
                bio: "Visionario de la arquitectura moderna con más de 12 años transformando el skyline de Buenos Aires. Su filosofía se basa en la honestidad material.",
                image: "https://lwbhsaaszlkvvxajfrzz.supabase.co/storage/v1/object/sign/Architect/person1.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kOGYzYzFjNC0xZWVmLTQ4ZDgtYWNjNy1hNDkxNGY2MTI0MzciLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJBcmNoaXRlY3QvcGVyc29uMS5qcGciLCJpYXQiOjE3NzYyMDQ2NDYsImV4cCI6MTgwNzc0MDY0Nn0.aO3XdJMcFOBws906EeT21QL11OwDzsNfKD9FIJUxBrI"
            },
            {
                name: "Lic. Martina Valli",
                role: "Interior Design Lead",
                bio: "Especialista en psicología del espacio. Martina crea atmósferas que no solo se ven bien, sino que se sienten como un refugio personal.",
                image: "https://lwbhsaaszlkvvxajfrzz.supabase.co/storage/v1/object/sign/Architect/person2.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV9kOGYzYzFjNC0xZWVmLTQ4ZDgtYWNjNy1hNDkxNGY2MTI0MzciLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJBcmNoaXRlY3QvcGVyc29uMi5qcGciLCJpYXQiOjE3NzYyMDQ2NTUsImV4cCI6MTgwNzc0MDY1NX0.MJ0Xx4bkb0WrijDUDSpKdhxfAZliIiT57hHmwxxZXzc"
            }
        ],
        awards: [
            { year: "2023", title: "Excelencia en Arquitectura Sustentable", award: "Gold Medal - CPAU", image: "https://images.unsplash.com/photo-1541829070764-84a7d30dee3f?q=80&w=600" },
            { year: "2022", title: "Innovación en Diseño de Interiores", award: "Premio Estilo - CABA", image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=600" }
        ],
        about_page: {
            story: "Fundado en 2012, JHS Arquitectos nació con la premisa de desafiar lo convencional. Lo que comenzó como un pequeño estudio boutique en Palermo se ha convertido en un referente de la arquitectura de alta gama, manteniendo siempre la cercanía y el compromiso personalizado con cada cliente.",
            philosophy: {
                title: "Arquitectura con Alma",
                text: "No creemos en las tendencias pasajeras. Diseñamos legados. Nuestra filosofía combina el respeto por el entorno natural con la innovación tecnológica BIM, asegurando que cada proyecto sea una inversión eterna en calidad de vida.",
                values: ["Minimalismo Expresivo", "Sustentabilidad Pasiva", "Rigor Técnico"]
            },
            qa: [
                { question: "¿Cuál es tu material favorito para trabajar?", answer: "El hormigón visto por su honestidad estructural y el cristal por cómo captura la luz." },
                { question: "¿Café o Té durante el proceso creativo?", answer: "Café de especialidad, sin duda. Es el combustible de nuestras ideas más audaces." },
                { question: "¿Inspiración fuera de la arquitectura?", answer: "La música clásica y el minimalismo japonés. Ambos buscan la armonía absoluta con el menor número de elementos." }
            ]
        },
        services_page: {
            hero: {
                title: "Inversión Espacial Consciente",
                subtitle: "Eliminamos la incertidumbre. Desglosamos nuestro valor en propuestas claras y transparentes."
            },
            packages: [
                {
                    id: "residencial-premium",
                    title: "Diseño Residencial High-End",
                    price_from: "8,500",
                    description: "Creamos hogares que son extensiones de tu personalidad. Ideal para quienes buscan exclusividad y confort absoluto.",
                    benefits: ["Planimetría 100% Personalizada", "Renders Fotorrealistas", "Gestión Municipal Incluida"],
                    cta: "AGENDAR CONSULTA",
                    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=800"
                },
                {
                    id: "retail-identity",
                    title: "Identidad Comercial & Retail",
                    price_from: "12,000",
                    description: "Diseño estratégico para negocios que quieren destacar. Transformamos metros cuadrados en experiencias de venta.",
                    benefits: ["Layout de Flujo de Clientes", "Manual de Marca Espacial", "Cronograma de Ejecución"],
                    cta: "IMPULSAR MI NEGOCIO",
                    image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=800"
                }
            ],
            process: [
                { step: "01", title: "Discovery Call", desc: "Entendemos tus metas, presupuesto y visión en una charla de 20 min." },
                { step: "02", title: "Briefing & Sitio", desc: "Visitamos el terreno y realizamos el escaneo 3D inicial." },
                { step: "03", title: "Anteproyecto", desc: "Presentación de ideas conceptuales y moodboards de materiales." },
                { step: "04", title: "Proyecto Ejecutivo", desc: "Documentación técnica detallada para construcción sin errores." },
                { step: "05", title: "Dirección de Obra", desc: "Supervisamos cada ladrillo para que la realidad supere al render." }
            ]
        },
        section_details: {
            Hero: {
                background_concept: "/images/modern-house.jpg",
                microtext: "Sede Central — Buenos Aires",
                title: "Proyectamos tu futuro. Construimos tu realidad.",
                subtitle: "En JHS Arquitectos fusionamos diseño innovador, funcionalidad y vanguardia para crear espacios que inspiran tu día a día.",
                cta_primary: "AGENDA TU CONSULTA",
                cta_secondary: "VER PROYECTOS"
            },
            Manifesto: {
                title: "Visión / Estatus / Elegancia",
                text: "No hacemos casas, diseñamos formas de vivir. Cada metro cuadrado que proyectamos está pensado para maximizar tu bienestar, reflejar tu identidad y elevar tu entorno."
            },
            Features: [
                {
                    title: "Arquitectura Residencial",
                    pain_point: "¿Buscás una casa que refleje quién sos? Vivir en un espacio genérico limita tu bienestar y desconexión diaria.",
                    solution: "Diseñamos casas pensadas para vivirlas. Creamos hogares a medida que combinan confort, iluminación natural y estética impecable.",
                    link: "Ver Proyectos Residenciales"
                },
                {
                    title: "Proyectos Comerciales y Oficinas",
                    pain_point: "¿Tu marca no se refleja en tu espacio? Un local que no atrae es una oportunidad de venta perdida en cada minuto.",
                    solution: "Potenciamos la identidad de tu negocio. Desarrollamos espacios funcionales y atractivos que captan la esencia de tu marca.",
                    link: "Ver Proyectos Corporativos"
                },
                {
                    title: "Dirección y Ejecución de Obra",
                    pain_point: "¿Miedo a los retrasos y sobrecostos? La gestión ineficiente de obra es la principal causa de estrés.",
                    solution: "Llevamos el plano a la realidad con precisión milimétrica. Nos encargamos de la gestión técnica y el control de calidad total.",
                    link: "Conocer Metodología"
                }
            ],
            Immersive: {
                steps: [
                    { title: "Paso 01 - Escaneo del Entorno", desc: "Capturamos el ADN del sitio en alta resolución con tecnología láser." },
                    { title: "Paso 02 - Proyección 3D", desc: "Modelado hiper-realista para toma de decisiones rápida." }
                ]
            },
            Roadmap: [
                { title: "Diseño Centrado en Vos", desc: "No imponemos un estilo; escuchamos tus necesidades y las transformamos en arquitectura tangible." },
                { title: "Innovación y Sustentabilidad", desc: "Aplicamos las últimas tendencias en materiales y eficiencia energética." },
                { title: "Transparencia Total", desc: "Presupuestos claros y plazos de entrega realistas. Te acompañamos con honestidad." }
            ],
            LeadMagnet_Calculator: {
                title: "Planificación Inteligente",
                subtitle: "Algoritmo de cálculo propio. Actualización semanal de costos."
            },
            Testimonials: [
                { 
                    name: "Roberto G.", 
                    project: "Cliente Residencial", 
                    text: "JHS transformó nuestro terreno en un hogar increíble. La atención al detalle y la luz natural son impresionantes. Manejaron el presupuesto sin sorpresas." 
                },
                { 
                    name: "Elena M.", 
                    project: "Empresaria", 
                    text: "El equipo entendió perfectamente el ADN de nuestra marca. Superaron expectativas y cumplieron el plazo exacto." 
                }
            ],
            Qualification: {
                title: "Cruce el Umbral",
                subtitle: "Una llamada de 15 minutos para descifrar el ADN de su proyecto. Sin compromisos, solo visión."
            }
        },
        contact_page: {
            hero: {
                title: "Conversemos sobre tu visión",
                subtitle: "Sin fricciones, sin esperas infinitas. Un camino directo hacia tu próximo espacio."
            },
            scheduling: {
                title: "Agenda una Llamada de Descubrimiento",
                subtitle: "Reserva 15 minutos directamente en nuestra agenda para hablar sobre tu proyecto.",
                calendly_url: "https://cal.com/jhs-architect/consulta-inicial", // Updated to Cal.com
                button_text: "VER DISPONIBILIDAD"
            },
            info: {
                address: "Av. del Libertador 1200, Recoleta, CABA",
                google_maps_embed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3284.444391629828!2d-58.3917894!3d-34.5930262!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x95bccabce5555555%3A0x5555555555555555!2sAv.%20del%20Libertador%201200%2C%20C1101%20ABN%2C%20Buenos%20Aires!5e0!3m2!1ses-419!2sar!4v1712280000000!5m2!1ses-419!2sar",
                markers: [
                    { lat: -34.593026, lng: -58.391789, title: "Sede Central - Recoleta" },
                    { lat: -34.583026, lng: -58.401789, title: "Proyecto Entregado - Palermo" },
                    { lat: -34.598026, lng: -58.381789, title: "Proyecto Entregado - Retiro" }
                ],
                response_time: "Garantizamos una respuesta en menos de 24 horas hábiles.",
                socials: [
                    { platform: "Instagram", url: "https://instagram.com/jhsarquitectos", icon: "instagram" },
                    { platform: "LinkedIn", url: "https://linkedin.com/company/jhsarquitectos", icon: "linkedin" },
                    { platform: "Pinterest", url: "https://pinterest.com/jhsarquitectos", icon: "pinterest" }
                ]
            }
        }
    }
};