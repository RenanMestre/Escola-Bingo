"use client"

import React, { useState, useEffect, ReactNode } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  MapPin, Phone, Mail, BookOpen, Users, Heart, 
  Lightbulb, Trophy, Menu, X, Star, ArrowRight, 
  GraduationCap, ChevronRight, CheckCircle2, Play
} from 'lucide-react';
import Link from "next/link";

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
    }

    h1, h2, h3, h4, h5, h6, .font-poppins {
      font-family: 'Poppins', sans-serif;
    }

    .glass-nav {
      background: rgba(15, 23, 42, 0.85);
      backdrop-filter: blur(12px);
      -webkit-backdrop-filter: blur(12px);
      border-bottom: 1px solid rgba(255, 255, 255, 0.1);
    }
    
    .text-gradient {
      background: linear-gradient(to right, #EAB308, #FDE047);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
    }
  `}} />
);
interface FadeInProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right";
  className?: string;
  fullWidth?: boolean;
}

const FadeIn = ({ children, delay = 0, direction = 'up', className = "", fullWidth = false }: FadeInProps) => {
  const directions = {
    up: { y: 40, x: 0 },
    down: { y: -40, x: 0 },
    left: { x: 40, y: 0 },
    right: { x: -40, y: 0 },
    none: { x: 0, y: 0 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={`${className} ${fullWidth ? 'w-full' : ''}`}
    >
      {children}
    </motion.div>
  );
};

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Início', href: '#home' },
  ];

  return (
    <header className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${isScrolled ? 'glass-nav py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-6 max-w-7xl flex justify-between items-center">
        {/* Logo */}
        <div className="flex items-center gap-3">
          <img src="/img/logo.png" alt="Logo" width={60} height={60} className="w-10 h-12" />
          <div className="flex flex-col">
            <span className={`font-poppins font-bold leading-none ${isScrolled ? 'text-white' : 'text-white'} text-lg`}>E.M. Carolina</span>
            <span className={`text-xs ${isScrolled ? 'text-slate-300' : 'text-slate-200'}`}>Moreira da Silva</span>
          </div>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.name} href={link.href} className="text-sm font-medium text-white/80 hover:text-yellow-400 transition-colors">
              {link.name}
            </a>
          ))}
          <a href="/bingo" className="px-5 py-2.5 bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-semibold rounded-full transition-all hover:shadow-[0_0_15px_rgba(234,179,8,0.4)] hover:-translate-y-0.5">
            Bingo
          </a>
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
            className="md:hidden bg-slate-900 border-t border-slate-800 px-6 py-4"
          >
            <div className="flex flex-col gap-4">

              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={() => setMobileMenuOpen(false)} 
                  className="text-white font-medium py-2 border-b border-slate-800"
                >
                  {link.name}
                </a>
              ))}

              {/* 🔥 BOTÃO BINGO NO MOBILE */}
              <a 
                href="/bingo"
                onClick={() => setMobileMenuOpen(false)}
                className="mt-2 px-5 py-3 bg-yellow-500 text-slate-900 font-semibold rounded-lg text-center"
              >
                Bingo
              </a>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

const HeroSection = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 w-full h-full">
        <div className="absolute inset-0 bg-gradient-to-r from-slate-900/95 via-slate-900/80 to-emerald-900/60 mix-blend-multiply"></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="max-w-3xl">
          <FadeIn delay={0.1}>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-300 text-sm font-semibold mb-6 backdrop-blur-sm">
              <Star size={16} className="text-yellow-400" />
              <span>Educação Pública de Excelência</span>
            </div>
          </FadeIn>
          
          <FadeIn delay={0.2}>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6 font-poppins">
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
            <a href="#contato" className="px-8 py-4 bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-bold rounded-lg transition-all flex items-center gap-2 hover:shadow-[0_0_20px_rgba(234,179,8,0.3)] hover:-translate-y-1">
              Garanta sua Vaga
              <ArrowRight size={20} />
            </a>
            <a href="#sobre" className="px-8 py-4 bg-white/10 hover:bg-white/20 text-white font-semibold rounded-lg backdrop-blur-sm border border-white/10 transition-all flex items-center gap-2 hover:-translate-y-1">
              Conheça a Escola
            </a>
          </FadeIn>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }} 
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center p-1">
          <div className="w-1.5 h-3 bg-white/60 rounded-full"></div>
        </div>
      </motion.div>
    </section>
  );
};

const AboutSection = () => {
  return (
    <section id="sobre" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative element */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-50 rounded-full blur-3xl opacity-60 -translate-y-1/2 translate-x-1/3"></div>

      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          <div className="relative">
            <FadeIn direction="right">
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=2132&auto=format&fit=crop" 
                  alt="Professora ensinando alunos" 
                  className="w-full h-[500px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/80 to-transparent flex items-end p-8">
                  <div className="text-white">
                    <p className="font-poppins font-semibold text-xl mb-1">Tradição & Inovação</p>
                    <p className="text-white/80">Formando cidadãos para o futuro</p>
                  </div>
                </div>
              </div>
              {/* Floating Badge */}
              <motion.div 
                whileHover={{ y: -5 }}
                className="absolute -bottom-6 -right-6 bg-yellow-500 p-6 rounded-xl shadow-xl z-20 hidden md:block"
              >
                <div className="flex items-center gap-4">
                  <div className="bg-white p-3 rounded-full text-yellow-600">
                    <Trophy size={28} />
                  </div>
                  <div>
                    <p className="text-slate-900 font-bold text-2xl font-poppins">100%</p>
                    <p className="text-slate-800 text-sm font-medium">Dedicação ao Ensino</p>
                  </div>
                </div>
              </motion.div>
            </FadeIn>
          </div>

          <div>
            <FadeIn delay={0.1}>
              <h2 className="text-emerald-600 font-semibold tracking-wider uppercase text-sm mb-3">Nossa Instituição</h2>
              <h3 className="text-3xl md:text-4xl font-bold text-slate-900 mb-6 font-poppins leading-tight">
                Muito mais que uma escola, um ambiente de transformação.
              </h3>
              <p className="text-slate-600 mb-8 leading-relaxed text-lg">
                A Escola Municipal Carolina Moreira da Silva orgulha-se de oferecer uma educação pública de qualidade incomparável. Nosso foco é o desenvolvimento humano integral, combinando rigor acadêmico com suporte emocional e social para nossos alunos.
              </p>
            </FadeIn>

            <div className="space-y-6">
              <FadeIn delay={0.2}>
                <div className="flex gap-4 p-5 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-lg transition-all">
                  <div className="bg-emerald-100 text-emerald-600 p-3 rounded-lg h-fit">
                    <Lightbulb size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg mb-1 font-poppins">Missão</h4>
                    <p className="text-slate-600 text-sm">Garantir acesso ao conhecimento através de práticas pedagógicas inovadoras e inclusivas, preparando o aluno para os desafios da vida.</p>
                  </div>
                </div>
              </FadeIn>

              <FadeIn delay={0.3}>
                <div className="flex gap-4 p-5 rounded-xl border border-slate-100 bg-slate-50 hover:bg-white hover:shadow-lg transition-all">
                  <div className="bg-blue-100 text-blue-600 p-3 rounded-lg h-fit">
                    <Heart size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 text-lg mb-1 font-poppins">Valores</h4>
                    <p className="text-slate-600 text-sm">Respeito, ética, empatia, diversidade e o compromisso inabalável com a educação e o acolhimento da comunidade.</p>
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
      emerald: 'bg-emerald-100 text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white',
      blue: 'bg-blue-100 text-blue-600 group-hover:bg-blue-600 group-hover:text-white',
      rose: 'bg-rose-100 text-rose-600 group-hover:bg-rose-600 group-hover:text-white',
      yellow: 'bg-yellow-100 text-yellow-600 group-hover:bg-yellow-500 group-hover:text-white',
      purple: 'bg-purple-100 text-purple-600 group-hover:bg-purple-600 group-hover:text-white',
      teal: 'bg-teal-100 text-teal-600 group-hover:bg-teal-600 group-hover:text-white',
    };

    return map[color as keyof typeof map] || map.emerald;
  };

  return (
    <section id="diferenciais" className="py-24 bg-slate-50">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <FadeIn>
            <h2 className="text-emerald-600 font-semibold tracking-wider uppercase text-sm mb-3">Por que nos escolher?</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-slate-900 font-poppins mb-6">
              Nossos Diferenciais
            </h3>
            <p className="text-slate-600">
              Pilares que fazem da nossa escola um referencial em educação e desenvolvimento cidadão na região.
            </p>
          </FadeIn>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feat, index) => (
            <FadeIn key={index} delay={0.1 * index}>
              <div className="group bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-xl hover:-translate-y-2 transition-all duration-300">
                <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 transition-colors duration-300 ${getColorClasses(feat.color)}`}>
                  {React.cloneElement(feat.icon, { size: 28 })}
                </div>
                <h4 className="text-xl font-bold text-slate-900 mb-3 font-poppins">{feat.title}</h4>
                <p className="text-slate-600 leading-relaxed">{feat.desc}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
};

const LocationSection = () => {
  return (
    <section id="contato" className="py-24 bg-white">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid lg:grid-cols-5 gap-12 bg-white rounded-3xl shadow-2xl overflow-hidden border border-slate-100">
          
          {/* Info Side */}
          <div className="lg:col-span-2 p-10 md:p-12 bg-slate-900 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500 rounded-full blur-3xl opacity-10 translate-x-1/2 -translate-y-1/2"></div>
            
            <FadeIn>
              <h3 className="text-3xl font-bold font-poppins mb-2">Visite Nossa Escola</h3>
              <p className="text-slate-400 mb-10">Estamos de portas abertas para receber você e sua família.</p>
              
              <div className="space-y-8">
                <div className="flex items-start gap-4">
                  <div className="bg-white/10 p-3 rounded-lg text-yellow-400 mt-1">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <h5 className="font-semibold text-lg font-poppins mb-1">Endereço</h5>
                    <p className="text-slate-300 leading-relaxed text-sm">
                      R. Natal, 79 - Jardim Oratório<br />
                      Mauá - SP<br />
                      CEP: 09380-536
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-white/10 p-3 rounded-lg text-yellow-400">
                    <Phone size={24} />
                  </div>
                  <div>
                    <h5 className="font-semibold text-lg font-poppins mb-1">Telefone</h5>
                    <p className="text-slate-300 text-sm">(11) 4512-7710</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-white/10 p-3 rounded-lg text-yellow-400">
                    <Mail size={24} />
                  </div>
                  <div>
                    <h5 className="font-semibold text-lg font-poppins mb-1">Horário</h5>
                    <p className="text-slate-300 text-sm">Segunda a Sexta: 7h às 17h</p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Map Side */}
          <div className="lg:col-span-3 min-h-[400px]">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14619.576081180805!2d-46.46788870183107!3d-23.64402638464205!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x94ce695f26ff9841%3A0xcda138fbacbfed1e!2sJardim%20Orat%C3%B3rio%2C%20Mau%C3%A1%20-%20SP!5e0!3m2!1spt-BR!2sbr!4v1715000000000!5m2!1spt-BR!2sbr" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
              className="grayscale hover:grayscale-0 transition-all duration-500"
              title="Mapa do Jardim Oratório - Mauá"
            ></iframe>
          </div>

        </div>
      </div>
    </section>
  );
};

const BingoEventSection = () => {
  const prizes = [
    "Liquidificador",
    "Cestas básicas",
    "Sanduicheira",
    "Cafeteira",
    "Porta condimentos",
    "Jogo de copos",
    "Panela elétrica",
    "Edredom",
    "Cesto de roupas",
    "Batedeira",
    "+ de 12 prêmios incríveis"
  ];

  return (
    <section id="bingo-evento" className="relative py-28 bg-slate-950 text-white overflow-hidden">

      {/* BACKGROUND ANIMADO */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-1/3 w-[500px] h-[500px] bg-yellow-500/10 blur-3xl rounded-full animate-pulse"></div>
        <div className="absolute bottom-0 right-1/3 w-[500px] h-[500px] bg-emerald-500/10 blur-3xl rounded-full animate-pulse"></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">

        {/* HEADER */}
        <div className="text-center mb-14">
          <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 text-sm font-semibold mb-4 animate-pulse">
            🎟 Evento Oficial 2026
          </span>

          <h2 className="text-5xl md:text-6xl font-bold font-poppins mb-4">
            Bingo <span className="text-yellow-400">Beneficente</span>
          </h2>

          <p className="text-slate-300 max-w-2xl mx-auto text-lg">
            Um dia especial de diversão, solidariedade e prêmios incríveis para toda a comunidade escolar.
          </p>
        </div>

        {/* INFO CARDS */}
        <div className="grid md:grid-cols-3 gap-6 mb-10">

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300">
            <p className="text-yellow-400 font-bold mb-2">📅 Data</p>
            <p className="text-xl font-semibold">20 de Junho de 2026</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300">
            <p className="text-yellow-400 font-bold mb-2">⏰ Horário</p>
            <p className="text-xl font-semibold">09h às 16h</p>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6 hover:-translate-y-2 transition-all duration-300">
            <p className="text-yellow-400 font-bold mb-2">🎟 Cartelas</p>
            <p className="text-xl font-semibold">3 por R$ 10,00</p>
          </div>
        </div>

        {/* RODADA DIAMANTE DESTACADA */}
        <div className="relative mb-14">

          {/* glow animado */}
          <div className="absolute inset-0 bg-yellow-500 blur-2xl opacity-20 animate-pulse rounded-3xl"></div>

          <div className="relative bg-gradient-to-r from-yellow-400 to-amber-500 text-slate-900 rounded-3xl p-10 text-center shadow-2xl hover:scale-[1.02] transition-transform">

            <div className="text-2xl font-bold font-poppins mb-2">
              💎 Rodada Diamante
            </div>

            <p className="text-lg font-semibold">
              Air Fryer — Cartela única por R$ 5,00
            </p>

            <div className="mt-4 text-sm font-medium opacity-80">
              Prêmio especial exclusivo do evento
            </div>
          </div>
        </div>

        {/* PRÊMIOS */}
        <div className="text-center mb-8">
          <h3 className="text-3xl font-bold font-poppins mb-2">
            🎁 Prêmios Imperdíveis
          </h3>
          <p className="text-slate-400">
            Confira alguns dos itens que serão sorteados
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">

          {prizes.map((item, i) => (
            <div
              key={i}
              className="group relative bg-white/5 border border-white/10 rounded-2xl p-5 hover:bg-white/10 hover:scale-105 transition-all duration-300 overflow-hidden"
            >
              {/* glow hover */}
              <div className="absolute inset-0 bg-yellow-500/0 group-hover:bg-yellow-500/10 transition-all duration-500"></div>

              <p className="relative text-slate-200 font-medium text-center">
                {item}
              </p>
            </div>
          ))}

        </div>

        {/* CTA FINAL */}
        <div className="mt-16 text-center">
          <button className="px-10 py-4 bg-yellow-500 hover:bg-yellow-400 text-slate-900 font-bold rounded-full text-lg transition-all hover:scale-105 shadow-lg shadow-yellow-500/20">
            Participar do Evento 🎟
          </button>
        </div>

      </div>
    </section>
  );
};

const CTAAndFooter = () => {
  return (
    <>
      <section className="py-20 relative overflow-hidden bg-emerald-700">
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?q=80&w=2070&auto=format&fit=crop" 
            alt="Fundo escola" 
            className="w-full h-full object-cover opacity-10 mix-blend-overlay"
          />
        </div>
        <div className="container mx-auto px-6 max-w-4xl text-center relative z-10">
          <FadeIn>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6 font-poppins">
              Faça Parte da Nossa História
            </h2>
            <p className="text-emerald-100 text-lg mb-10 max-w-2xl mx-auto">
              Garanta a vaga do seu filho em uma escola que valoriza a excelência, a segurança e o futuro.
            </p>
          </FadeIn>
        </div>
      </section>

      <footer className="bg-slate-950 text-slate-400 py-12 border-t border-slate-800">
        <div className="container mx-auto px-6 max-w-7xl">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-yellow-500">
                <GraduationCap size={18} />
              </div>
              <span className="font-poppins font-semibold text-white">E.M. Carolina Moreira da Silva</span>
            </div>
            
            <div className="text-sm text-center md:text-left">
              &copy; {new Date().getFullYear()} Desenvolvido pela <a href="https://scripthadder.com.br" className="text-yellow-400 hover:text-yellow-300 transition-colors">ScriptHadder</a> todos os direitos reservados.
            </div>

            <div className="flex gap-4">
              {['Termos', 'Privacidade', 'Portal da Transparência'].map(link => (
                <a key={link} href="#" className="text-sm hover:text-yellow-400 transition-colors">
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
    <div className="min-h-screen font-sans selection:bg-yellow-500 selection:text-slate-900 overflow-x-hidden">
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