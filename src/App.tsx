import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Services } from "./pages/Services";
import { Projects } from "./pages/Projects";
import { ProjectDetail } from "./pages/ProjectDetail";
import { Contact } from "./pages/Contact";
import { Gallery } from "./pages/Gallery";
import { Blog } from "./pages/Blog";
import { Admin } from "./pages/Admin";
import { UserProvider } from "@/context/UserContext";

import { Navbar } from "@/components/sections/Navbar";
import { Footer } from "@/components/sections/Footer";
import { WhatsAppWidget } from "@/components/ui/WhatsAppWidget";
import { ScrollToTop } from "@/components/ui/ScrollToTop";
import { PageTransition } from "@/components/ui/PageTransition";
import { LoadingScreen } from "@/components/ui/LoadingScreen";



// --- AI AGENT GUIDANCE ---
// Template: Arquitectura Premium
// 1. Branding y servicios: src/config.ts
// 2. Paleta de colores: tailwind.config.ts
// -------------------------



function App() {
    return (
        <UserProvider>
            {/* Initial loading screen — only on first visit per session */}
            <LoadingScreen />
            <Router>
                {/* Utility: scroll to top + accordion curtain on every route change */}
                <ScrollToTop />
                <PageTransition />

                <div className="relative min-h-screen bg-[#0F1115] overflow-x-hidden">
                    <div className="noise-bg" />
                    <Navbar />
                    <Routes>
                        <Route path="/" element={<Home />} />
                        <Route path="/about" element={<About />} />
                        <Route path="/projects" element={<Projects />} />
                        <Route path="/projects/:id" element={<ProjectDetail />} />
                        <Route path="/services" element={<Services />} />
                        <Route path="/gallery" element={<Gallery />} />
                        <Route path="/blog" element={<Blog />} />
                        <Route path="/contact" element={<Contact />} />
                        <Route path="/admin" element={<Admin />} />
                    </Routes>
                    <Footer />
                    <WhatsAppWidget />
                </div>
            </Router>
        </UserProvider>
    );
}

export default App;

