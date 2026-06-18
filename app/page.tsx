"use client"

import React, { useState, useEffect, useRef, ReactNode } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { 
  MapPin, Phone, Mail, BookOpen, Users, Heart, 
  Lightbulb, Trophy, Menu, X, Star, ArrowRight, 
  GraduationCap, ChevronRight, CheckCircle2, Play,
  CalendarDays, Clock, Ticket
} from 'lucide-react';

const GlobalStyles = () => (
  <style dangerouslySetInnerHTML={{__html: `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Poppins:wght@500;600;700;800&display=swap');
    
    html {
      scroll-behavior: smooth;
    }
    
    body {
      font-family: 'Inter', sans-serif;
      background-color: #F8FAFC;
      color: #0F172A;
      overflow-x: hidden;
    }

    h1, h2, h3, h4, h5, h6, .font-poppins {
      font-family: 'Poppins', sans-serif;
    }

    .glass-nav {
      background: rgba(15, 23, 42, 0.85);
      backdrop-filter: blur(16px);
      -webkit-backdrop-filter: blur(16px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    }
    
    .text-gradient {
      background: linear-gradient(135deg, #EAB308, #FDE047, #EAB308);
      background-size: 200% auto;
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      animation: shine 3s linear infinite;
    }

    @keyframes shine {
      to {
        background-position: 200% center;
      }
    }

    /* Hide scrollbar for clean UI */
    ::-webkit-scrollbar {
      width: 10px;
    }
    ::-webkit-scrollbar-track {
      background: #0F172A;
    }
    ::-webkit-scrollbar-thumb {
      background: #334155;
      border-radius: 5px;
    }
    ::-webkit-scrollbar-thumb:hover {
      background: #EAB308;
    }
  `}} />
);

// --- Componentes Reutilizáveis ---

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  className?: string;
  fullWidth?: boolean;
}

const FadeIn = ({ children, delay = 0, direction = 'up', className = "", fullWidth = false }: FadeInProps) => {
  const directions = {
    up: { y: 50, x: 0 },
    down: { y: -50, x: 0 },
    left: { x: 50, y: 0 },
    right: { x: -50, y: 0 },
    none: { x: 0, y: 0 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`${className} ${fullWidth ? 'w-full' : ''}`}
    >
      {children}
    </motion.div>
  );
};

// --- Seções ---

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { scrollYProgress } = useScroll();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
    { name: 'Sobre', href: '#sobre' },
    { name: 'Diferenciais', href: '#diferenciais' },
    { name: 'Contato', href: '#contato' },
  ];

  return (
    <>
      {/* Scroll Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-yellow-500 origin-left z-[60]"
        style={{ scaleX: scrollYProgress }}
      />

      <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-6'}`}>
        <div className="container mx-auto px-6 max-w-7xl flex justify-between items-center">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-3 cursor-pointer"
            onClick={() => window.scrollTo(0, 0)}
          >
            <img src="/img/logo.png" alt="Logo" width={40} height={40} className="w-10 h-12 rounded-full" />
            <div className="flex flex-col">
              <span className={`font-poppins font-bold leading-none ${isScrolled ? 'text-white' : 'text-white'} text-xl`}>E.M. Carolina</span>
              <span className={`text-xs font-medium tracking-wide ${isScrolled ? 'text-yellow-400' : 'text-yellow-400'}`}>Moreira da Silva</span>
            </div>
          </motion.div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link, i) => (
              <motion.a 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                key={link.name} 
                href={link.href} 
                className="text-sm font-medium text-white/80 hover:text-yellow-400 transition-colors relative group"
              >
                {link.name}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-yellow-400 transition-all duration-300 group-hover:w-full"></span>
              </motion.a>
            ))}
            <motion.a 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.4 }}
              href="/bingo" 
              className="px-6 py-2.5 bg-yellow-500 text-slate-900 font-bold rounded-full transition-all duration-300 hover:shadow-[0_0_20px_rgba(234,179,8,0.5)] hover:-translate-y-1 relative overflow-hidden group"
            >
              <span className="relative z-10 flex items-center gap-2">
                <Ticket size={18} />
                Bingo
              </span>
              <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
            </motion.a>
          </nav>

          {/* Mobile Toggle */}
          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-slate-900/95 backdrop-blur-xl border-t border-slate-800 px-6 py-4 absolute w-full top-full"
            >
              <div className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <a 
                    key={link.name} 
                    href={link.href} 
                    onClick={() => setMobileMenuOpen(false)} 
                    className="text-white font-medium py-3 border-b border-slate-800 flex justify-between items-center"
                  >
                    {link.name}
                    <ChevronRight size={16} className="text-slate-500" />
                  </a>
                ))}
                <a 
                  href="/bingo"
                  onClick={() => setMobileMenuOpen(false)}
                  className="mt-4 px-5 py-4 bg-yellow-500 text-slate-900 font-bold rounded-xl text-center flex items-center justify-center gap-2 shadow-lg shadow-yellow-500/20"
                >
                  <Ticket size={20} />
                  Acessar Bingo
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>
    </>
  );
};

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Imagem de Fundo e Overlay com gradiente animado */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-slate-900/90 to-emerald-900/80 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1523050854058-8df90110c9f1?q=80&w=2070&auto=format&fit=crop"
          alt="Escola background"
          className="w-full h-full object-cover scale-105 animate-[pulse_20s_ease-in-out_infinite_alternate]"
        />
      </div>

      {/* Partículas Flutuantes */}
      <div className="absolute inset-0 z-10 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ y: [0, -40, 0], x: [0, 20, 0], rotate: 360 }} 
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-yellow-500/10 rounded-full blur-3xl"
        />
        <motion.div 
          animate={{ y: [0, 40, 0], x: [0, -30, 0], rotate: -360 }} 
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl"
        />
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-20">
        <div className="max-w-3xl">
          <FadeIn delay={0.1}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-slate-200 text-sm font-semibold mb-8 backdrop-blur-md shadow-lg">
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-yellow-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-yellow-500"></span>
              </span>
              Educação Pública de Excelência
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6 font-poppins">
              O futuro do seu filho <br className="hidden md:block"/>
              começa com <span className="text-gradient">Educação.</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.3}>
            <p className="text-lg md:text-xl text-slate-300 mb-10 max-w-2xl leading-relaxed">
              A Escola Municipal Carolina Moreira da Silva oferece um ambiente acolhedor, inovador e focado no desenvolvimento integral de crianças e jovens no Jardim Oratório.
            </p>
          </FadeIn>

          <FadeIn delay={0.4} className="flex flex-wrap gap-4">
            <a href="#contato" className="group px-8 py-4 bg-yellow-500 text-slate-900 font-bold rounded-xl transition-all flex items-center gap-2 hover:shadow-[0_0_30px_rgba(234,179,8,0.4)] hover:-translate-y-1 relative overflow-hidden">
              <span className="relative z-10 flex items-center gap-2">
                Garanta sua Vaga
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </span>
              <div className="absolute inset-0 h-full w-0 bg-white/20 transition-all duration-300 ease-out group-hover:w-full"></div>
            </a>
            <a href="#sobre" className="group px-8 py-4 bg-white/5 text-white font-semibold rounded-xl backdrop-blur-md border border-white/10 transition-all flex items-center gap-2 hover:-translate-y-1 hover:bg-white/10">
              Conheça a Escola
            </a>
          </FadeIn>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }} 
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50 z-20"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1 h-2 bg-yellow-500 rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

const AboutSection = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });
  
  // Parallax para a imagem
  const y = useTransform(scrollYProgress, [0, 1], ["-15%", "15%"]);

  return (
    <section id="sobre" ref={containerRef} className="py-28 bg-white relative overflow-hidden">
      {/* Elementos Decorativos */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-emerald-50/50 rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/3 pointer-events-none"></div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative">
            <FadeIn direction="right">
              <div className="relative rounded-3xl overflow-hidden shadow-2xl h-[500px] group">
                <motion.img 
                  style={{ y }}
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2132&auto=format&fit=crop" 
                  alt="Professora ensinando alunos" 
                  className="w-full h-[130%] object-cover absolute top-[-15%] group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-slate-900/40 to-transparent flex items-end p-8">
                  <div className="text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    <p className="font-poppins font-bold text-2xl mb-2 flex items-center gap-2">
                      <Star size={24} className="text-yellow-400 fill-yellow-400" />
                      Tradição & Inovação
                    </p>
                    <p className="text-white/80 text-lg">Formando cidadãos preparados para o futuro</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Badge Interativo */}
              <motion.div 
                animate={{ y: [-5, 5, -5] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-8 -right-8 bg-slate-900 p-6 rounded-2xl shadow-2xl z-20 hidden md:block border border-slate-800"
              >
                <div className="flex items-center gap-5">
                  <div className="bg-gradient-to-br from-yellow-400 to-yellow-600 p-4 rounded-xl text-slate-900 shadow-inner">
                    <Trophy size={32} />
                  </div>
                  <div>
                    <p className="text-white font-bold text-3xl font-poppins mb-1">100%</p>
                    <p className="text-slate-400 text-sm font-medium">Dedicação ao Ensino</p>
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          </div>

          <div>
            <FadeIn delay={0.1}>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-px w-8 bg-emerald-600"></div>
                <h2 className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Nossa Instituição</h2>
              </div>
              <h3 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6 font-poppins leading-tight">
                Muito mais que uma escola, um ambiente de <span className="text-emerald-600">transformação.</span>
              </h3>
              <p className="text-slate-600 mb-8 leading-relaxed text-lg">
                A Escola Municipal Carolina Moreira da Silva orgulha-se de oferecer uma educação pública de qualidade incomparável. Nosso foco é o desenvolvimento humano integral, combinando rigor acadêmico com suporte emocional.
              </p>
            </FadeIn>

            <div className="space-y-4">
              <FadeIn delay={0.2}>
                <div className="group flex gap-5 p-6 rounded-2xl border border-slate-100 bg-white hover:bg-slate-50 hover:border-emerald-100 hover:shadow-xl transition-all duration-300">
                  <div className="bg-emerald-50 text-emerald-600 p-4 rounded-xl h-fit group-hover:bg-emerald-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                    <Lightbulb size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xl mb-2 font-poppins">Missão</h4>
                    <p className="text-slate-600 leading-relaxed">Garantir acesso ao conhecimento através de práticas pedagógicas inovadoras e inclusivas, preparando o aluno para os desafios da vida.</p>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.3}>
                <div className="group flex gap-5 p-6 rounded-2xl border border-slate-100 bg-white hover:bg-slate-50 hover:border-blue-100 hover:shadow-xl transition-all duration-300">
                  <div className="bg-blue-50 text-blue-600 p-4 rounded-xl h-fit group-hover:bg-blue-600 group-hover:text-white transition-colors duration-300 shadow-sm">
                    <Heart size={28} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-xl mb-2 font-poppins">Valores</h4>
                    <p className="text-slate-600 leading-relaxed">Respeito, ética, empatia, diversidade e o compromisso inabalável com a educação e o acolhimento da comunidade.</p>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

const FeaturesSection = () => {
  const features = [
    { icon: <BookOpen />, title: 'Ensino de Qualidade', desc: 'Material didático atualizado e metodologias ativas de aprendizagem.', color: 'emerald' },
    { icon: <Users />, title: 'Corpo Docente', desc: 'Professores altamente qualificados e em constante capacitação.', color: 'blue' },
    { icon: <Heart />, title: 'Ambiente Acolhedor', desc: 'Espaço seguro e humanizado que respeita a individualidade do aluno.', color: 'rose' },
    { icon: <Lightbulb />, title: 'Projetos Pedagógicos', desc: 'Feiras de ciências, artes e tecnologia ao longo de todo o ano letivo.', color: 'yellow' },
    { icon: <Trophy />, title: 'Esporte e Cultura', desc: 'Atividades extracurriculares que estimulam o corpo e a mente.', color: 'purple' },
    { icon: <CheckCircle2 />, title: 'Inclusão', desc: 'Atendimento educacional especializado para garantir aprendizado a todos.', color: 'teal' },
  ];

  const getColorClasses = (color: string) => {
    const map = {
      emerald: 'bg-emerald-50 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white ring-emerald-500/30',
      blue: 'bg-blue-50 text-blue-600 group-hover:bg-blue-600 group-hover:text-white ring-blue-500/30',
      rose: 'bg-rose-50 text-rose-600 group-hover:bg-rose-600 group-hover:text-white ring-rose-500/30',
      yellow: 'bg-yellow-50 text-yellow-600 group-hover:bg-yellow-500 group-hover:text-white ring-yellow-500/30',
      purple: 'bg-purple-50 text-purple-600 group-hover:bg-purple-600 group-hover:text-white ring-purple-500/30',
      teal: 'bg-teal-50 text-teal-600 group-hover:bg-teal-600 group-hover:text-white ring-teal-500/30',
    };
    return map[color as keyof typeof map] || map.emerald;
  };

  return (
    <section id="diferenciais" className="py-28 bg-slate-50 relative">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <FadeIn>
            <div className="flex items-center justify-center gap-3 mb-4">
              <div className="h-px w-8 bg-emerald-600"></div>
              <h2 className="text-emerald-600 font-bold tracking-widest uppercase text-sm">Por que nos escolher?</h2>
              <div className="h-px w-8 bg-emerald-600"></div>
            </div>
            <h3 className="text-4xl md:text-5xl font-bold text-slate-900 font-poppins mb-6">
              Pilares da Nossa Educação
            </h3>
            <p className="text-slate-600 text-lg">
              Fatores que fazem da nossa escola um referencial em educação, inovação e desenvolvimento cidadão na região.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, index) => (
            <FadeIn key={index} delay={0.1 * index}>
              <div className="group bg-white p-8 rounded-3xl shadow-sm border border-slate-100 hover:shadow-2xl hover:-translate-y-2 transition-all duration-500 relative overflow-hidden">
                {/* Efeito Glow no fundo no Hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-transparent to-slate-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                <div className={`relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 transition-all duration-500 group-hover:ring-4 group-hover:scale-110 shadow-sm ${getColorClasses(feat.color)}`}>
                  {React.cloneElement(feat.icon, { size: 32, className: "transform group-hover:rotate-6 transition-transform duration-500" })}
                </div>
                <h4 className="relative z-10 text-2xl font-bold text-slate-900 mb-4 font-poppins group-hover:text-emerald-700 transition-colors">{feat.title}</h4>
                <p className="relative z-10 text-slate-600 leading-relaxed text-lg">{feat.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const CountdownTimer = () => {
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 });
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
    // Data alvo: 20 de Junho de 2026 às 09:00:00
    const targetDate = new Date('2026-06-20T09:00:00').getTime();

    const interval = setInterval(() => {
      const now = new Date().getTime();
      const distance = targetDate - now;

      if (distance < 0) {
        clearInterval(interval);
      } else {
        setTimeLeft({
          days: Math.floor(distance / (1000 * 60 * 60 * 24)),
          hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((distance % (1000 * 60)) / 1000)
        });
      }
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  if (!isClient) return null;

  return (
    <div className="flex justify-center gap-3 md:gap-6 my-10">
      {Object.entries(timeLeft).map(([unit, value]) => (
        <div key={unit} className="flex flex-col items-center">
          <div className="w-16 h-16 md:w-24 md:h-24 bg-slate-800/80 backdrop-blur-md rounded-2xl flex items-center justify-center border border-slate-700 shadow-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-b from-white/5 to-transparent"></div>
            <span className="text-3xl md:text-5xl font-bold font-poppins text-yellow-400 relative z-10">
              {value.toString().padStart(2, '0')}
            </span>
          </div>
          <span className="text-xs md:text-sm text-slate-400 mt-3 font-medium uppercase tracking-wider">
            {unit === 'days' ? 'Dias' : unit === 'hours' ? 'Horas' : unit === 'minutes' ? 'Min' : 'Seg'}
          </span>
        </div>
      ))}
    </div>
  );
};

const BingoEventSection = () => {
  const prizes = [
    "Smart TV 50\"", "Liquidificador", "Cestas básicas", "Sanduicheira", 
    "Cafeteira", "Jogo de Panelas", "Panela elétrica", "Fritadeira Sem Óleo"
  ];

  return (
    <section id="bingo-evento" className="relative py-32 bg-slate-950 text-white overflow-hidden">

      {/* BACKGROUND ANIMADO COMPLEXO */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1511512578047-dfb367046420?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center opacity-5 mix-blend-screen"></div>
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-yellow-500/20 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-emerald-600/20 blur-[120px] rounded-full animate-[pulse_6s_ease-in-out_infinite_alternate]"></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        {/* HEADER */}
        <div className="text-center mb-6">
          <FadeIn>
            <span className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-sm font-bold mb-6 tracking-wide uppercase shadow-[0_0_15px_rgba(234,179,8,0.2)]">
              <Star size={16} className="fill-yellow-400" />
              Grande Evento 2026
            </span>

            <h2 className="text-5xl md:text-7xl font-bold font-poppins mb-6">
              Bingo <span className="text-gradient">Beneficente</span>
            </h2>

            <p className="text-slate-300 max-w-2xl mx-auto text-xl leading-relaxed">
              Junte-se a nós para um dia inesquecível de diversão em comunidade. Ajude a escola e concorra a prêmios incríveis!
            </p>
          </FadeIn>
        </div>

        {/* CONTADOR REGRESSIVO */}
        <FadeIn delay={0.2}>
          <CountdownTimer />
        </FadeIn>

        {/* INFO CARDS (Data, Hora, Valor) */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          <FadeIn delay={0.3} direction="up" className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:-translate-y-2 hover:bg-white/10 transition-all duration-300 flex flex-col items-center text-center">
            <div className="bg-yellow-500/20 p-4 rounded-2xl text-yellow-400 mb-4">
              <CalendarDays size={32} />
            </div>
            <p className="text-slate-400 font-medium mb-1 uppercase tracking-wider text-sm">Data do Evento</p>
            <p className="text-2xl font-bold font-poppins text-white">20 Junho, 2026</p>
          </FadeIn>

          <FadeIn delay={0.4} direction="up" className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:-translate-y-2 hover:bg-white/10 transition-all duration-300 flex flex-col items-center text-center">
            <div className="bg-emerald-500/20 p-4 rounded-2xl text-emerald-400 mb-4">
              <Clock size={32} />
            </div>
            <p className="text-slate-400 font-medium mb-1 uppercase tracking-wider text-sm">Horário</p>
            <p className="text-2xl font-bold font-poppins text-white">09:00 às 16:00</p>
          </FadeIn>

          <FadeIn delay={0.5} direction="up" className="bg-white/5 backdrop-blur-md border border-white/10 rounded-3xl p-8 hover:-translate-y-2 hover:bg-white/10 transition-all duration-300 flex flex-col items-center text-center">
            <div className="bg-blue-500/20 p-4 rounded-2xl text-blue-400 mb-4">
              <Ticket size={32} />
            </div>
            <p className="text-slate-400 font-medium mb-1 uppercase tracking-wider text-sm">Cartelas Promocionais</p>
            <p className="text-2xl font-bold font-poppins text-white">3 por R$ 10,00</p>
          </FadeIn>
        </div>

        {/* RODADA DIAMANTE COM DESTAQUE PREMIUM */}
        <FadeIn delay={0.6}>
          <div className="relative mb-20 max-w-4xl mx-auto group cursor-pointer">
            <div className="absolute inset-0 bg-yellow-500 blur-3xl opacity-20 group-hover:opacity-40 transition-opacity duration-700 rounded-[3rem]"></div>
            <div className="relative bg-gradient-to-br from-yellow-400 via-amber-500 to-yellow-600 text-slate-900 rounded-[2.5rem] p-12 text-center shadow-2xl hover:scale-[1.02] transition-transform duration-500 overflow-hidden border border-yellow-300">
              {/* Brilho interno */}
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/30 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
              
              <div className="text-3xl font-bold font-poppins mb-3 flex justify-center items-center gap-3">
                <span className="text-4xl">💎</span> Rodada Diamante Premium
              </div>
              <p className="text-2xl font-semibold opacity-90 mb-6">
                Concorra a uma Air Fryer — Cartela Única: R$ 5,00
              </p>
              <div className="inline-flex items-center gap-2 bg-slate-900 text-yellow-400 px-6 py-2 rounded-full text-sm font-bold tracking-widest uppercase shadow-inner">
                Sorteio Principal às 13:20hrs
              </div>
            </div>
          </div>
        </FadeIn>

        {/* PRÊMIOS - GRID MODERNO */}
        <FadeIn delay={0.7}>
          <div className="text-center mb-10">
            <h3 className="text-3xl font-bold font-poppins mb-3 flex justify-center items-center gap-3">
              <Trophy className="text-yellow-400" size={32} />
              Prêmios em Destaque
            </h3>
            <p className="text-slate-400">Dezenas de itens para você ganhar e levar para casa</p>
          </div>

          <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4">
            {prizes.map((item, i) => (
              <div key={i} className="group relative bg-slate-900/50 backdrop-blur-sm border border-slate-800 rounded-2xl p-6 hover:bg-slate-800 hover:border-yellow-500/50 hover:-translate-y-1 transition-all duration-300 overflow-hidden flex items-center justify-center text-center h-24">
                <div className="absolute inset-0 bg-yellow-500/0 group-hover:bg-yellow-500/5 transition-colors duration-500"></div>
                <p className="relative text-slate-300 font-medium text-lg group-hover:text-white transition-colors">
                  {item}
                </p>
              </div>
            ))}
          </div>
        </FadeIn>

        {/* CTA PARA SISTEMA DE BINGO */}
        <FadeIn delay={0.8} className="mt-20 text-center">
          <a href="/bingo" className="inline-flex items-center gap-3 px-10 py-5 bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-bold rounded-full text-xl transition-all hover:scale-105 shadow-[0_0_40px_rgba(234,179,8,0.3)] hover:shadow-[0_0_60px_rgba(234,179,8,0.5)]">
            <Play size={24} className="fill-slate-900" />
            Acessar Painel do Bingo
          </a>
          <p className="mt-4 text-slate-400 text-sm">Exclusivo para o locutor e organização do evento</p>
        </FadeIn>

      </div>
    </section>
  );
};

const LocationSection = () => {
  return (
    <section id="contato" className="py-28 bg-white relative">
      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <FadeIn>
          <div className="grid lg:grid-cols-5 gap-0 bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100">
            
            {/* Info Side */}
            <div className="lg:col-span-2 p-12 lg:p-16 bg-slate-900 text-white relative overflow-hidden flex flex-col justify-center">
              <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500 rounded-full blur-[100px] opacity-20 translate-x-1/3 -translate-y-1/3"></div>
              
              <h3 className="text-4xl font-bold font-poppins mb-4 relative z-10">Fale Conosco</h3>
              <p className="text-slate-400 mb-12 relative z-10 text-lg">Estamos de portas abertas para receber você e sua família.</p>
              
              <div className="space-y-10 relative z-10">
                <div className="flex items-start gap-5 group">
                  <div className="bg-white/10 p-4 rounded-2xl text-yellow-400 group-hover:bg-yellow-500 group-hover:text-slate-900 transition-colors shadow-lg">
                    <MapPin size={28} />
                  </div>
                  <div>
                    <h5 className="font-semibold text-xl font-poppins mb-2">Endereço</h5>
                    <p className="text-slate-300 leading-relaxed">
                      R. Natal, 79 - Jardim Oratório<br />
                      Mauá - SP, CEP: 09380-536
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-5 group">
                  <div className="bg-white/10 p-4 rounded-2xl text-yellow-400 group-hover:bg-yellow-500 group-hover:text-slate-900 transition-colors shadow-lg">
                    <Phone size={28} />
                  </div>
                  <div>
                    <h5 className="font-semibold text-xl font-poppins mb-2">Telefone</h5>
                    <p className="text-slate-300 text-lg">(11) 4512-7710</p>
                  </div>
                </div>

                <div className="flex items-center gap-5 group">
                  <div className="bg-white/10 p-4 rounded-2xl text-yellow-400 group-hover:bg-yellow-500 group-hover:text-slate-900 transition-colors shadow-lg">
                    <Mail size={28} />
                  </div>
                  <div>
                    <h5 className="font-semibold text-xl font-poppins mb-2">Horário</h5>
                    <p className="text-slate-300 text-lg">Seg a Sex: 7h às 17h</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Map Side (Framer motion hover un-grayscale) */}
            <div className="lg:col-span-3 min-h-[500px] relative group">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14619.576081180805!2d-46.46788870183107!3d-23.64402638464205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce695f26ff9841%3A0xcda138fbacbfed1e!2sJardim%20Orat%C3%B3rio%2C%20Mau%C3%A1%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1715000000000!5m2!1spt-BR!2sbr" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                className="grayscale opacity-80 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700 w-full h-full absolute inset-0"
                title="Mapa do Jardim Oratório - Mauá"
              ></iframe>
              {/* Overlay for aesthetic until hovered */}
              <div className="absolute inset-0 bg-slate-900/10 pointer-events-none group-hover:opacity-0 transition-opacity duration-700"></div>
            </div>

          </div>
        </FadeIn>
      </div>
    </section>
  );
};

const CTAAndFooter = () => {
  return (
    <>
      <section className="py-24 relative overflow-hidden bg-emerald-800">
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=2070&auto=format&fit=crop" 
            alt="Fundo escola" 
            className="w-full h-full object-cover opacity-20 mix-blend-overlay"
          />
        </div>
        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 font-poppins leading-tight">
              Faça Parte da Nossa <span className="text-yellow-400">História</span>
            </h2>
            <p className="text-emerald-100 text-xl mb-10 max-w-2xl mx-auto font-medium">
              Garanta a vaga do seu filho em uma escola que valoriza a excelência, a segurança e o futuro.
            </p>
          </FadeIn>
        </div>
      </section>

      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-yellow-500 shadow-lg">
                <GraduationCap size={20} />
              </div>
              <span className="font-poppins font-bold text-white text-lg tracking-wide">E.M. Carolina Moreira da Silva</span>
            </div>
            
            <div className="text-sm font-medium text-center md:text-left">
              &copy; {new Date().getFullYear()} Desenvolvido pela <a href="https://scripthadder.com.br" className="text-yellow-400 hover:text-yellow-300 transition-colors underline underline-offset-4">ScriptHadder</a>. Todos os direitos reservados.
            </div>

            <div className="flex gap-6">
              {['Termos', 'Privacidade', 'Transparência'].map(link => (
                <a key={link} href="#" className="text-sm font-medium hover:text-yellow-400 transition-colors">
                  {link}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

const App = () => {
  return (
    <div className="min-h-screen font-sans selection:bg-yellow-500 selection:text-slate-900 overflow-x-hidden bg-slate-50">
      <GlobalStyles />
      <Navbar />
      
      <main>
        <HeroSection />
        <AboutSection />
        <FeaturesSection />
        <BingoEventSection />
        <LocationSection />
        <CTAAndFooter />
      </main>
    </div>
  );
};

export default App;