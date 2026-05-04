import { useState, useEffect, ReactNode } from 'react';
import {
  Home,
  Search,
  UserCheck,
  Wallet,
  BedDouble,
  Bath,
  ChevronRight,
  CheckCircle2,
  Award,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SplineScene } from '@/components/ui/splite';
import { Spotlight } from '@/components/ui/spotlight';
import { 
  SERVICES, 
  PROPERTIES, 
  TESTIMONIALS, 
  TEAM, 
  FAQS 
} from './constants.ts';

// --- Shared Components ---

const Button = ({ 
  children, 
  variant = 'primary', 
  className = '', 
  ...props 
}: { 
  children: ReactNode; 
  variant?: 'primary' | 'secondary' | 'outline' | 'gold'; 
  className?: string;
  [key: string]: any;
}) => {
  const variants = {
    primary: 'bg-growner-green text-white hover:bg-growner-dark',
    secondary: 'bg-white text-growner-green hover:bg-growner-cream',
    outline: 'border-2 border-white text-white hover:bg-white/10',
    gold: 'bg-growner-gold text-white hover:opacity-90',
  };

  return (
    <button 
      className={`px-8 py-3 rounded-full font-medium transition-all duration-300 disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

const SectionHeading = ({ 
  title, 
  subtitle, 
  light = false,
  centered = true 
}: { 
  title: string; 
  subtitle?: string; 
  light?: boolean;
  centered?: boolean;
}) => (
  <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
    <h2 className={`text-3xl md:text-4xl font-bold mb-4 ${light ? 'text-white' : 'text-growner-dark'}`}>
      {title}
    </h2>
    {subtitle && (
      <p className={`text-lg max-w-2xl ${centered ? 'mx-auto' : ''} ${light ? 'text-white/80' : 'text-growner-dark/70'}`}>
        {subtitle}
      </p>
    )}
  </div>
);

// --- Sections ---

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-growner-gold selection:text-white">
      {/* 1. NAVBAR */}
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b ${
          scrolled ? 'bg-white border-stone-200 shadow-sm py-3' : 'bg-transparent border-transparent py-5'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 bg-growner-green flex items-center justify-center rounded-lg">
              <div className="w-4 h-4 border-2 border-growner-gold rotate-45"></div>
            </div>
            <span className={`text-xl font-bold tracking-tight uppercase ${scrolled ? 'text-growner-green' : 'text-white'}`}>
              Growner <span className="font-light">Propiedades</span>
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-8">
            {['Servicios', 'Propiedades', 'Nosotros', 'Blog'].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className={`text-sm font-medium hover:text-growner-gold transition-colors ${
                  scrolled ? 'text-stone-600' : 'text-white/90'
                }`}
              >
                {item}
              </a>
            ))}
            <button className="bg-growner-green text-white px-5 py-2 rounded-full text-sm font-semibold hover:opacity-90 transition-all">
              Hablar con un asesor
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? (
              <X className={scrolled ? 'text-growner-dark' : 'text-white'} />
            ) : (
              <Menu className={scrolled ? 'text-growner-dark' : 'text-white'} />
            )}
          </button>
        </div>

        {/* Mobile menu overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="absolute top-full left-0 right-0 bg-white shadow-xl p-6 md:hidden flex flex-col gap-4 border-t border-stone-100"
            >
              {['Servicios', 'Propiedades', 'Nosotros', 'Blog'].map((item) => (
                <a key={item} href="#" className="text-stone-600 text-sm font-medium py-2 border-b border-stone-50">{item}</a>
              ))}
              <Button variant="primary">Hablar con un asesor</Button>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* 2. HERO */}
      <section className="relative min-h-screen flex items-center overflow-hidden bg-growner-dark">
        <Spotlight className="-top-40 left-0 md:left-60 md:-top-20" fill="white" />

        <div className="container mx-auto px-6 flex flex-col lg:flex-row items-center min-h-screen gap-0">
          {/* Left: text content */}
          <div className="flex-1 relative z-10 pt-28 pb-12 lg:py-0">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-1.5 mb-8"
            >
              <span className="w-2 h-2 bg-growner-gold rounded-full animate-pulse" />
              <span className="text-white/70 text-xs font-medium tracking-widest uppercase">Especialistas Sector Oriente RM</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
              className="text-4xl md:text-5xl xl:text-6xl font-bold text-white leading-tight mb-6 tracking-tight"
            >
              Tu próxima propiedad<br />
              en el oriente de Santiago,{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-growner-gold to-yellow-300 font-light italic">
                con acompañamiento real.
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25 }}
              className="text-base md:text-lg mb-10 max-w-lg text-neutral-400 leading-relaxed"
            >
              Te ayudamos a comprar o vender con seguridad, sin sorpresas y con un asesor dedicado exclusivamente a ti.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-3 mb-10"
            >
              <button className="bg-growner-green border border-growner-gold/50 text-white px-8 py-3 rounded-lg text-sm font-bold shadow-lg shadow-growner-green/20 hover:brightness-110 transition-all">
                Quiero comprar
              </button>
              <button className="bg-white/5 border border-white/20 text-white px-8 py-3 rounded-lg text-sm font-bold backdrop-blur-sm hover:bg-white/10 transition-all">
                Quiero vender
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.55 }}
              className="max-w-sm bg-white/5 border border-white/10 p-1.5 rounded-xl flex backdrop-blur-sm"
            >
              <input
                type="text"
                placeholder="¿Qué tipo de propiedad buscas?"
                className="flex-grow px-4 text-sm bg-transparent focus:outline-none text-white placeholder:text-white/30"
              />
              <button className="bg-growner-gold text-growner-dark px-5 py-2 rounded-lg text-xs font-bold uppercase tracking-wider hover:opacity-90 transition-all shrink-0">
                Buscar
              </button>
            </motion.div>
          </div>

          {/* Right: Spline 3D scene */}
          <div className="flex-1 relative h-[400px] lg:h-screen w-full">
            <SplineScene
              scene="https://prod.spline.design/kZDDjO5HuC9GJUM2/scene.splinecode"
              className="w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* 3. CREDIBILITY BAR */}
      <section className="bg-growner-green py-5 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-around items-center gap-6">
            {[
              { val: '+200', label: 'Propiedades\ngestionadas' },
              { val: '+10', label: 'Años de\nexperiencia' },
              { val: '100%', label: 'Asesoría\npersonalizada' },
              { val: '+150', label: 'Clientes\nsatisfechos' }
            ].map((stat, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="text-growner-gold font-bold text-2xl tracking-tighter">{stat.val}</span>
                <span className="text-white text-[10px] uppercase tracking-widest opacity-80 leading-tight whitespace-pre-line font-medium">
                  {stat.label}
                </span>
                {i < 3 && <div className="hidden lg:block w-px h-6 bg-white/20 ml-8"></div>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SERVICES */}
      <section id="servicios" className="py-24 bg-growner-cream">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto flex flex-col md:flex-row gap-16">
            <div className="md:w-1/3">
              <h2 className="text-sm font-bold text-growner-green uppercase tracking-[0.2em] mb-6">¿Cómo te ayudamos?</h2>
              <p className="text-stone-500 text-sm leading-relaxed mb-8">
                Tenemos un servicio diseñado exactamente para tu situación, eliminando la incertidumbre del proceso inmobiliario.
              </p>
              <div className="space-y-4">
                {SERVICES.slice(0, 3).map((service, i) => (
                  <div key={service.id} className={`flex items-start gap-4 p-4 rounded-xl transition-all ${i === 0 ? 'bg-white shadow-subtle border-l-4 border-growner-green' : 'hover:bg-white/50'}`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-xs font-bold ${i === 0 ? 'bg-growner-green text-white' : 'border border-stone-200 text-stone-400'}`}>
                      0{i + 1}
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-growner-green">{service.title}</h4>
                      <p className="text-[11px] text-stone-500 line-clamp-1">{service.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="md:w-2/3 grid sm:grid-cols-2 gap-8">
              {SERVICES.map((service, i) => {
                const IconComp = { Home, Search, UserCheck, Wallet }[service.icon as any] || Home;
                return (
                  <motion.div 
                    whileHover={{ y: -5 }}
                    key={service.id} 
                    className="p-8 rounded-2xl bg-white shadow-subtle border border-stone-100 flex flex-col"
                  >
                    <div className="w-12 h-12 bg-growner-cream rounded-xl flex items-center justify-center mb-6">
                      <IconComp className="text-growner-green w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold mb-3 text-growner-green leading-tight">{service.title}</h3>
                    <p className="text-stone-500 text-xs leading-relaxed mb-6 flex-grow">{service.description}</p>
                    <button className="text-xs font-bold text-growner-gold uppercase tracking-widest hover:translate-x-1 transition-transform inline-flex items-center gap-2">
                      Ver más <ChevronRight className="w-3 h-3" />
                    </button>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 5. FEATURED PROPERTIES */}
      <section id="propiedades" className="py-24 bg-stone-100">
        <div className="container mx-auto px-6">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold text-growner-green tracking-tight">Propiedades destacadas</h2>
              <p className="text-stone-500 mt-2">Seleccionadas por nuestros mejores asesores.</p>
            </div>
            <a href="#" className="hidden sm:block text-xs font-bold text-growner-green uppercase tracking-widest border-b border-growner-green pb-1 transition-all hover:text-growner-gold hover:border-growner-gold">
              Ver todas las propiedades →
            </a>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {PROPERTIES.map((prop) => (
              <motion.div 
                key={prop.id}
                whileHover={{ y: -5 }}
                className="bg-white rounded-2xl overflow-hidden shadow-subtle transition-all border border-stone-200/50"
              >
                <div className="relative h-48 overflow-hidden">
                  <img src={prop.image} alt={prop.title} className="w-full h-full object-cover transition-transform duration-700 hover:scale-105" />
                  <div className="absolute top-3 left-3 bg-growner-green text-white px-3 py-1 rounded text-[10px] font-bold uppercase tracking-widest">
                    {prop.type}
                  </div>
                </div>
                <div className="p-5">
                  <p className="text-[10px] text-stone-400 font-bold uppercase tracking-[0.15em] mb-1">{prop.location}</p>
                  <h3 className="text-base font-bold text-growner-green mb-3 line-clamp-1">{prop.title}</h3>
                  
                  <div className="flex justify-between items-center mt-4 pt-4 border-t border-stone-50">
                    <span className="text-lg font-bold text-growner-green">{prop.price}</span>
                    <div className="flex items-center gap-3 text-[10px] font-bold text-stone-500">
                      <span className="flex items-center gap-1"><BedDouble className="w-3 h-3 text-growner-gold" /> {prop.beds}D</span>
                      <span className="flex items-center gap-1"><Bath className="w-3 h-3 text-growner-gold" /> {prop.baths}B</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. WHY CHOOSE US (Modified to match Natural Tones feel) */}
      <section id="nosotros" className="py-24 bg-growner-green text-white">
        <div className="container mx-auto px-6">
          <SectionHeading 
            light 
            title="Tu asesor trabaja exclusivamente para ti." 
            subtitle="Eliminamos los conflictos de interés habituales en las corretajes tradicionales."
          />
          
          <div className="grid md:grid-cols-3 gap-y-16 gap-x-12 max-w-5xl mx-auto">
            {[
              { 
                icon: UserCheck, 
                title: 'Acompañamiento real', 
                text: 'Estás con tu asesor experto en cada visita y negociación. Nunca delegamos tu proceso.' 
              },
              { 
                icon: CheckCircle2, 
                title: 'Transparencia total', 
                text: 'Honestidad radical en cada tasación y contrato. Sin sorpresas de último minuto.' 
              },
              { 
                icon: Award, 
                title: 'Especialistas RM Oriente', 
                text: 'Dominamos el mercado de Vitacura, Las Condes y Lo Barnechea con datos reales.' 
              }
            ].map((item, i) => (
              <div key={i} className="flex flex-col items-center text-center">
                <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-6 transform rotate-3 hover:rotate-0 transition-transform">
                  <item.icon className="w-8 h-8 text-growner-gold" />
                </div>
                <h3 className="text-xl font-bold mb-3">{item.title}</h3>
                <p className="text-stone-300 text-sm leading-relaxed">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 11. CONTACT / LEAD CAPTURE - Adapted to Sidebar theme style */}
      <section id="contacto" className="py-24 bg-stone-100">
        <div className="container mx-auto px-6">
          <div className="max-w-5xl mx-auto bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 lg:p-16 flex flex-col justify-center">
              <h2 className="text-sm font-bold text-growner-gold uppercase tracking-[0.2em] mb-4">Contacto</h2>
              <h3 className="text-4xl font-bold text-growner-green mb-6">¿Listo para dar el primer paso?</h3>
              <p className="text-slate-500 mb-10 leading-relaxed">
                Cuéntanos tu situación y un asesor experto se contactará contigo en menos de 24 horas hábiles.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-stone-600">
                  <div className="w-10 h-10 bg-growner-cream rounded-full flex items-center justify-center">
                    <MessageCircle className="w-5 h-5 text-growner-green" />
                  </div>
                  <span className="font-semibold">+56 9 1234 5678</span>
                </div>
                <div className="flex items-center gap-4 text-stone-600">
                  <div className="w-10 h-10 bg-growner-cream rounded-full flex items-center justify-center">
                    <Mail className="w-5 h-5 text-growner-green" />
                  </div>
                  <span className="font-semibold">hola@growner.cl</span>
                </div>
              </div>
            </div>
            
            <div className="lg:w-1/2 bg-growner-green p-12 lg:p-16 text-white relative">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
               <h3 className="text-xl font-bold mb-2">Déjanos tus datos</h3>
               <p className="text-white/60 text-xs mb-8">Un asesor te contactará en menos de 24 horas.</p>
               
               <form className="space-y-4">
                 <input type="text" placeholder="Nombre" className="w-full bg-white/10 border border-white/20 rounded px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-growner-gold transition-all" />
                 <input type="tel" placeholder="WhatsApp" className="w-full bg-white/10 border border-white/20 rounded px-4 py-3 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-growner-gold transition-all" />
                 <select className="w-full bg-white/10 border border-white/20 rounded px-4 py-3 text-sm text-white/50 focus:outline-none focus:border-growner-gold transition-all appearance-none cursor-pointer">
                    <option>¿Qué necesitas?</option>
                    <option>Comprar</option>
                    <option>Vender</option>
                    <option>Asesoría</option>
                 </select>
                 <button className="w-full bg-growner-gold text-growner-green font-bold text-xs py-4 rounded uppercase tracking-[0.1em] mt-4 hover:brightness-110 shadow-lg transition-all">
                   Quiero que me contacten
                 </button>
                 <div className="pt-4 flex items-center gap-3 text-[10px] text-white/50">
                    <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div> 
                    Asesores en línea ahora
                 </div>
               </form>
            </div>
          </div>
        </div>
      </section>

      {/* 12. FOOTER */}
      <footer className="bg-growner-footer text-white py-10 px-6 border-t border-white/5">
        <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-8 text-[11px] text-white/40 font-medium">
          <div className="flex items-center gap-3">
             <div className="w-6 h-6 border border-growner-gold rotate-45 flex items-center justify-center">
                <div className="w-2 h-2 bg-growner-gold"></div>
             </div>
             <span>© 2024 Growner Propiedades • Especialistas en Sector Oriente RM</span>
          </div>
          
          <div className="flex gap-8 uppercase tracking-[0.15em] font-bold">
            <a href="#" className="hover:text-white transition-colors">Términos</a>
            <a href="#" className="hover:text-white transition-colors">Privacidad</a>
            <a href="#" className="hover:text-white transition-colors">Contacto</a>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <div className="fixed bottom-10 right-8 w-12 h-12 bg-green-500 rounded-full shadow-lg shadow-green-500/20 flex items-center justify-center cursor-pointer hover:scale-110 active:scale-95 transition-all z-50">
          <svg className="w-6 h-6 text-white fill-current" viewBox="0 0 24 24">
            <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.588-5.946 0-6.556 5.332-11.888 11.888-11.888 3.176 0 6.161 1.237 8.404 3.48s3.481 5.229 3.481 8.406c0 6.556-5.332 11.888-11.888 11.888-2.01 0-3.989-.511-5.741-1.482l-6.243 1.705z"></path>
          </svg>
      </div>
    </div>
  );
}
