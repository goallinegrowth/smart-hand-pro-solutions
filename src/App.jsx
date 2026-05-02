import React, { useEffect, useRef, useState, useMemo } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';
import {
  Wrench,
  Zap,
  Droplets,
  Flame,
  Snowflake,
  ChevronRight,
  Menu,
  X,
  Phone,
  Globe,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Settings,
  Shield,
  Heart
} from 'lucide-react';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

// --- Utility ---
function cn(...inputs) {
  return twMerge(clsx(inputs));
}

gsap.registerPlugin(ScrollTrigger);

// --- Components ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={cn(
      "fixed top-6 left-1/2 -translate-x-1/2 z-[100] transition-all duration-500 ease-out flex items-center justify-between px-6 py-3 rounded-full border",
      isScrolled
        ? "w-[calc(100%-2rem)] md:w-max md:min-w-[700px] bg-white/70 backdrop-blur-xl border-black/5 shadow-lg py-2"
        : "w-[calc(100%-3rem)] md:w-max md:min-w-[700px] bg-transparent border-white/10"
    )}>
      <div className="flex items-center gap-2">
        <div className="w-8 h-8 rounded-lg bg-smart-blue flex items-center justify-center">
          <Wrench className="w-5 h-5 text-white" />
        </div>
        <span className={cn(
          "font-bold text-lg tracking-tight transition-colors duration-500",
          isScrolled ? "text-deep-blue" : "text-white"
        )}>
          Smart Hand Pro
        </span>
      </div>

      <div className="hidden md:flex items-center gap-8 px-4 font-medium">
        {['Inicio', 'Servicios', 'Sobre Nosotros', 'Contacto'].map((item) => (
          <a
            key={item}
            href={`#${item.toLowerCase()}`}
            className={cn(
              "hover:text-smart-blue transition-colors text-sm uppercase tracking-widest",
              isScrolled ? "text-charcoal" : "text-white/80"
            )}
          >
            {item}
          </a>
        ))}
      </div>

      <div className="flex items-center gap-4">
        <a href="https://wa.me/14076001605?text=Hola,%20me%20interesa%20un%20servicio%20de%20Smart%20Hand%20Pro" target="_blank" className="hidden lg:flex items-center gap-2 px-5 py-2 rounded-full bg-smart-blue text-white font-bold text-xs uppercase tracking-wider magnetic-btn">
          <Phone className="w-3.5 h-3.5" />
          WhatsApp
        </a>
        <div className={cn(
          "p-2 rounded-full border transition-colors md:hidden",
          isScrolled ? "border-black/10 text-charcoal" : "border-white/20 text-white"
        )}>
          <Menu className="w-5 h-5" />
        </div>
      </div>
    </nav>
  );
};

const Hero = () => {
  const containerRef = useRef(null);

  useGSAP(() => {
    const tl = gsap.timeline();
    tl.from(".hero-line-1", {
      y: 60,
      opacity: 0,
      duration: 1.2,
      ease: "power3.out"
    })
      .from(".hero-line-2", {
        y: 80,
        opacity: 0,
        duration: 1.4,
        ease: "power4.out"
      }, "-=0.8")
      .from(".hero-cta", {
        scale: 0.9,
        opacity: 0,
        duration: 0.8,
        ease: "back.out(1.7)"
      }, "-=0.6");
  }, { scope: containerRef });

  return (
    <section ref={containerRef} className="relative h-[100dvh] flex flex-col justify-end p-8 md:p-24 overflow-hidden bg-black">
      <img
        src="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?auto=format&fit=crop&q=80&w=2070"
        className="absolute inset-0 w-full h-full object-cover opacity-50 scale-105"
        alt="Engineering details"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

      <div className="relative z-10 max-w-5xl">
        <h1 className="text-white flex flex-col gap-2">
          <span className="hero-line-1 font-bold text-3xl md:text-5xl uppercase tracking-tighter opacity-80 font-sans">
            La precisión es la
          </span>
          <span className="hero-line-2 font-serif italic text-6xl md:text-[10rem] leading-[0.85] text-energy-yellow">
            MAESTRÍA.
          </span>
        </h1>

        <p className="hero-line-1 text-white/60 max-w-xl mt-8 text-lg md:text-xl font-medium leading-relaxed">
          Servicios bilingües de HVAC, plomería y electricidad con un estándar de ejecución que redefine el mantenimiento del hogar.
        </p>

        <div className="hero-cta mt-12 flex flex-wrap gap-4">
          <a href="https://wa.me/14076001605?text=Hola,%20necesito%20un%20servicio%20de%20HVAC%20en%20Orlando" target="_blank" className="px-8 py-4 rounded-full bg-smart-blue text-white font-bold text-lg magnetic-btn flex items-center gap-3">
            Agenda Ahora <ArrowRight className="w-5 h-5" />
          </a>
          <button className="px-8 py-4 rounded-full border border-white/20 text-white font-bold text-lg backdrop-blur-md hover:bg-white/10 transition-colors">
            Ver Servicios
          </button>
        </div>
      </div>
    </section>
  );
};

const StatusBadge = () => (
  <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-green-500/10 border border-green-500/20 text-green-500 font-mono text-[10px] uppercase tracking-[0.2em] mb-6">
    <span className="relative flex h-2 w-2">
      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
      <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
    </span>
    System Operational
  </div>
);

const FeatureShuffler = () => {
  const [items, setItems] = useState([
    { title: "HVAC Precision", icon: <Snowflake className="text-cool-teal" /> },
    { title: "Smart Plumbing", icon: <Droplets className="text-smart-blue" /> },
    { title: "Grid Integration", icon: <Zap className="text-energy-yellow" /> }
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setItems(prev => {
        const next = [...prev];
        next.unshift(next.pop());
        return next;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative h-48 w-full mt-4">
      {items.map((item, idx) => (
        <div
          key={item.title}
          className="absolute inset-x-0 transition-all duration-700 ease-[cubic-bezier(0.34,1.56,0.64,1)]"
          style={{
            transform: `translateY(${idx * 24}px) translateZ(${-idx * 50}px) scale(${1 - idx * 0.05})`,
            zIndex: items.length - idx,
            opacity: 1 - idx * 0.4
          }}
        >
          <div className="bg-white p-6 rounded-2xl border border-black/5 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-off-white rounded-xl shadow-inner">
              {item.icon}
            </div>
            <span className="font-bold text-lg md:text-xl tracking-tight">{item.title}</span>
          </div>
        </div>
      ))}
    </div>
  );
};

const TelemetryTypewriter = () => {
  const [text, setText] = useState("");
  const fullText = "System Check: Analyzing HVAC airflow... Result: OPTIMAL. Scanning electrical panel load... Result: STABLE. Pressure testing plumbing lines... Result: 100% SEALED. Protocol Handover: Client access granted.";

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      setText(fullText.slice(0, i));
      i++;
      if (i > fullText.length) i = 0;
    }, 4000 / fullText.length);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-[#0A0A0A] p-6 rounded-3xl border border-white/5 font-mono text-[10px] md:text-xs overflow-hidden mt-4 shadow-2xl">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/10">
        <span className="text-white/30 uppercase tracking-[0.2em]">Diagnostic Terminal</span>
        <div className="w-1.5 h-1.5 rounded-full bg-energy-yellow animate-pulse" />
      </div>
      <div className="text-green-400/80 leading-relaxed min-h-[80px]">
        {text}<span className="inline-block w-2 h-4 bg-green-500 ml-1 translate-y-1 animate-pulse" />
      </div>
    </div>
  );
};

const ProtocolSection = () => {
  const sectionRef = useRef(null);

  useGSAP(() => {
    const cards = gsap.utils.toArray('.protocol-card');
    cards.forEach((card, i) => {
      if (i === cards.length - 1) return;

      ScrollTrigger.create({
        trigger: card,
        start: "top top",
        pin: true,
        pinSpacing: false,
        scrub: true,
        onUpdate: (self) => {
          const progress = self.progress;
          gsap.set(card, {
            scale: 1 - (progress * 0.1),
            filter: `blur(${progress * 10}px)`,
            opacity: 1 - progress
          });
        }
      });
    });
  }, { scope: sectionRef });

  const steps = [
    {
      num: "01",
      title: "Diagnóstico Integral",
      desc: "Nuestros técnicos bilingües analizan cada componente utilizando tecnología de telemetría avanzada para identificar la raíz del problema.",
      color: "bg-smart-blue",
      icon: <Settings className="w-12 h-12 text-white/20" />
    },
    {
      num: "02",
      title: "Ejecución de Alta Fidelidad",
      desc: "Reparamos con precisión de ingeniero. Cada diagnóstico es exhaustivo, cada solución es duradera.",
      color: "bg-deep-blue",
      icon: <Shield className="w-12 h-12 text-white/20" />
    },
    {
      num: "03",
      title: "Soporte de Por Vida",
      desc: "Smart Hand Pro no desaparece. Ofrecemos mantenimiento proactivo para asegurar que su hogar funcione como un instrumento afinado.",
      color: "bg-charcoal",
      icon: <Heart className="w-12 h-12 text-white/20" />
    }
  ];

  return (
    <section ref={sectionRef} className="bg-black py-0">
      {steps.map((step) => (
        <div key={step.num} className="protocol-card h-screen w-full flex items-center justify-center p-8 md:p-24 sticky top-0 overflow-hidden">
          <div className={cn("absolute inset-0 opacity-20", step.color)} />
          <div className="relative z-10 grid md:grid-cols-2 gap-12 max-w-7xl w-full items-center">
            <div className="space-y-6">
              <span className="font-mono text-energy-yellow text-2xl tracking-[0.5em]">{step.num}</span>
              <h2 className="text-white text-5xl md:text-7xl font-bold uppercase tracking-tighter leading-none">
                {step.title}
              </h2>
              <p className="text-white/60 text-xl max-w-md leading-relaxed">
                {step.desc}
              </p>
            </div>
            <div className="flex justify-end opacity-20 md:opacity-100">
              <div className="w-64 h-64 md:w-96 md:h-96 border-4 border-energy-yellow/20 rounded-full flex items-center justify-center animate-spin-slow">
                <div className="w-48 h-48 md:w-72 md:h-72 border-2 border-white/10 rounded-full flex items-center justify-center">
                  {step.icon}
                </div>
              </div>
            </div>
          </div>
        </div>
      ))}
    </section>
  );
};

const Philosophy = () => {
  const sectionRef = useRef(null);

  useGSAP(() => {
    gsap.from(".philo-text", {
      scrollTrigger: {
        trigger: sectionRef.current,
        start: "top 70%",
        toggleActions: "play none none reverse"
      },
      y: 50,
      opacity: 0,
      stagger: 0.2,
      duration: 1,
      ease: "power3.out"
    });
  }, { scope: sectionRef });

  return (
    <section ref={sectionRef} className="py-32 px-8 md:px-24 bg-off-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
        <StatusBadge />
        <p className="philo-text text-charcoal/40 uppercase tracking-[0.3em] font-bold mb-8">Nuestra Filosofía</p>
        <div className="philo-text max-w-4xl space-y-12">
          <h3 className="text-3xl md:text-4xl text-charcoal font-medium leading-relaxed">
            "La mayoría de los servicios se enfocan en la reparación superficial y temporal."
          </h3>
          <div className="w-px h-24 bg-charcoal/10 mx-auto" />
          <h2 className="text-5xl md:text-8xl font-serif italic text-smart-blue leading-none">
            Nosotros nos enfocamos en la <span className="text-energy-yellow">Arquitectura</span> de la Eficiencia.
          </h2>
        </div>
        <button className="philo-text mt-16 px-10 py-5 rounded-full bg-charcoal text-white font-bold text-lg hover:bg-black transition-colors flex items-center gap-4">
          Conoce el Método Smart <ArrowRight className="w-5 h-5 text-energy-yellow" />
        </button>
      </div>
      {/* Background Texture Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://images.unsplash.com/photo-1517646287270-a5a9ca602e5c?auto=format&fit=crop&q=80&w=2070')] bg-cover mix-blend-overlay" />
    </section>
  );
};

const Footer = () => (
  <footer className="bg-black text-white py-24 px-8 md:px-24 rounded-t-[3rem] md:rounded-t-[5rem] relative z-20 overflow-hidden">
    <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-16 md:gap-8">
      <div className="col-span-1 md:col-span-2 space-y-8">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-smart-blue flex items-center justify-center">
            <Wrench className="w-6 h-6 text-white" />
          </div>
          <span className="text-2xl font-bold tracking-tighter">Smart Hand Pro</span>
        </div>
        <p className="text-white/40 max-w-sm text-lg">
          Soluciones inteligentes para el mantenimiento integral del hogar. Bilingüe, profesional y preciso.
        </p>
        <div className="flex gap-4">
          <a href="tel:4076001605" className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-energy-yellow/50 transition-colors">
            <Phone className="w-6 h-6 text-energy-yellow" />
          </a>
          <a href="https://wa.me/14076001605?text=Hola,%20necesito%20un%20servicio%20de%20Smart%20Hand%20Pro" target="_blank" className="p-4 rounded-2xl bg-white/5 border border-white/5 hover:border-energy-yellow/50 transition-colors">
            <Globe className="w-6 h-6 text-energy-yellow" />
          </a>
        </div>
      </div>

      <div className="space-y-6">
        <p className="uppercase tracking-widest font-bold text-xs text-energy-yellow">Navegación</p>
        <ul className="space-y-4 text-white/60">
          <li><a href="#" className="hover:text-white transition-colors">Inicio</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Servicios</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Protocolos</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Contacto</a></li>
        </ul>
      </div>

      <div className="space-y-6">
        <p className="uppercase tracking-widest font-bold text-xs text-energy-yellow">Legal</p>
        <ul className="space-y-4 text-white/60">
          <li><a href="#" className="hover:text-white transition-colors">Privacidad</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Términos</a></li>
          <li><a href="#" className="hover:text-white transition-colors">Privacidad</a></li>
        </ul>
      </div>
    </div>

    <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-8">
      <p className="text-white/20 text-sm font-mono">&copy; 2026 Smart Hand Pro Solutions. Built for Precision.</p>
      <StatusBadge />
    </div>
  </footer>
);

export default function App() {
  return (
    <main className="font-sans antialiased text-charcoal bg-off-white selection:bg-energy-yellow selection:text-black">
      <Navbar />
      <Hero />

      <section className="py-24 px-8 md:px-24 bg-white grid grid-cols-1 md:grid-cols-3 gap-16 items-start">
        <div className="flex flex-col gap-6 sticky top-32">
          <StatusBadge />
          <h2 className="text-5xl md:text-6xl font-bold tracking-tighter uppercase font-sans leading-none">
            Expertise <br /> <span className="text-smart-blue italic">Sin Fronteras</span>
          </h2>
          <p className="text-charcoal/60 text-xl leading-relaxed max-w-md">
            Diseñados para la eficiencia. Construidos para durar. Cada intervención es un caso de estudio en precisión técnica bilingüe.
          </p>
          <button className="group flex items-center gap-2 font-bold text-charcoal hover:text-smart-blue transition-colors mt-4 text-lg">
            Explorar Protocolos <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="md:col-span-2 space-y-12">
          <div className="bg-paper p-8 md:p-12 rounded-[3.5rem] border border-black/5 flex flex-col justify-between group overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500">
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <ShieldCheck className="w-6 h-6 text-smart-blue" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-charcoal/40">Module A-1</span>
              </div>
              <h3 className="text-3xl font-bold mb-4">Live Service Validator</h3>
              <p className="text-charcoal/60 text-lg leading-relaxed">Rotación activa de especialidades técnicas validadas bajo estándares Pro.</p>
            </div>
            <FeatureShuffler />
          </div>

          <div className="bg-paper p-8 md:p-12 rounded-[3.5rem] border border-black/5 flex flex-col justify-between group overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-500">
            <div className="mb-12">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle2 className="w-6 h-6 text-energy-yellow" />
                <span className="font-mono text-[10px] uppercase tracking-widest text-charcoal/40">Module B-4</span>
              </div>
              <h3 className="text-3xl font-bold mb-4">Diagnostic Telemetry</h3>
              <p className="text-charcoal/60 text-lg leading-relaxed">Monitoreo de logs en tiempo real durante la fase de análisis crítico.</p>
            </div>
            <TelemetryTypewriter />
          </div>
        </div>
      </section>

      <Philosophy />
      <ProtocolSection />

      {/* Membership / Pricing CTA */}
      <section className="py-32 px-8 md:px-24 bg-white text-center">
        <h2 className="text-5xl md:text-8xl font-bold uppercase tracking-tight mb-12">
          ¿Listo para la <span className="text-smart-blue">Excelencia</span>?
        </h2>
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          <div className="p-8 rounded-[3rem] bg-off-white border border-black/5 text-left space-y-6">
            <h3 className="text-2xl font-bold">Residencial</h3>
            <ul className="space-y-3 text-charcoal/60">
              <li className="flex items-center gap-2 font-medium"><Clock className="w-4 h-4 text-smart-blue" /> Respuesta 24h</li>
              <li className="flex items-center gap-2 font-medium"><ShieldCheck className="w-4 h-4 text-smart-blue" /> Garantía de 1 año</li>
            </ul>
            <button className="w-full py-4 rounded-full bg-charcoal text-white font-bold text-sm uppercase tracking-widest">Solicitar</button>
          </div>
          <div className="p-8 rounded-[3rem] bg-smart-blue text-white text-left space-y-6 scale-105 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 p-6 opacity-10"><Zap className="w-32 h-32" /></div>
            <h3 className="text-2xl font-bold">Pro Member</h3>
            <ul className="space-y-3 text-white/80">
              <li className="flex items-center gap-2 font-medium"><Clock className="w-4 h-4 text-energy-yellow" /> Prioridad Inmediata</li>
              <li className="flex items-center gap-2 font-medium"><ShieldCheck className="w-4 h-4 text-energy-yellow" /> Inspecciones Trimestrales</li>
            </ul>
            <button className="w-full py-4 rounded-full bg-white text-smart-blue font-bold text-sm uppercase tracking-widest shadow-lg">Unirse Ahora</button>
          </div>
          <div className="p-8 rounded-[3rem] bg-off-white border border-black/5 text-left space-y-6">
            <h3 className="text-2xl font-bold">Corporativo</h3>
            <ul className="space-y-3 text-charcoal/60">
              <li className="flex items-center gap-2 font-medium"><Clock className="w-4 h-4 text-smart-blue" /> Gestor de Cuenta</li>
              <li className="flex items-center gap-2 font-medium"><ShieldCheck className="w-4 h-4 text-smart-blue" /> SLAs Personalizados</li>
            </ul>
            <button className="w-full py-4 rounded-full bg-charcoal text-white font-bold text-sm uppercase tracking-widest">Consultar</button>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
