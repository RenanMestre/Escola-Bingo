"use client";

import { ReactNode } from "react";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {  
  RotateCcw, 
  History, 
  Trophy, 
  Heart, 
  Info,
  AlertTriangle,
  Clock as ClockIcon,
  Diamond
} from 'lucide-react';
import Image from "next/image";
import Clock from "../components/Clock";
import { LogOut } from "lucide-react";
import { useRouter } from "next/navigation";
import WelcomeModal from "../components/WelcomeModal";

const GlobalStyles = () => (
  <style dangerouslySetInnerHTML={{__html: `
    @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Poppins:wght@500;600;700;800&display=swap');
    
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

    /* Custom Scrollbar for history */
    .custom-scrollbar::-webkit-scrollbar {
      width: 8px;
      height: 8px;
    }
    .custom-scrollbar::-webkit-scrollbar-track {
      background: rgba(15, 23, 42, 0.05);
      border-radius: 10px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb {
      background: rgba(15, 23, 42, 0.2);
      border-radius: 10px;
    }
    .custom-scrollbar::-webkit-scrollbar-thumb:hover {
      background: rgba(15, 23, 42, 0.4);
    }
  `}} />
);

interface FadeInProps {
  children: ReactNode;
  delay?: number;
  className?: string;
}

const FadeIn = ({ children, delay = 0, className = "" }: FadeInProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.5, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
);

interface ConfirmModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  message: string;
}

const ConfirmModal = ({ isOpen, onClose, onConfirm, title, message }: ConfirmModalProps) => (
  <AnimatePresence>
    {isOpen && (
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          className="bg-white rounded-2xl shadow-2xl p-6 max-w-md w-full relative"
        >
          <div className="flex items-center gap-4 mb-4 text-rose-600">
            <div className="p-3 bg-rose-100 rounded-full">
              <AlertTriangle size={24} />
            </div>
            <h3 className="text-xl font-bold font-poppins text-slate-900">{title}</h3>
          </div>
          <p className="text-slate-600 mb-8">{message}</p>
          <div className="flex justify-end gap-3">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-lg font-medium text-slate-600 hover:bg-slate-100 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={() => {
                onConfirm();
                onClose();
              }}
              className="px-5 py-2.5 rounded-lg font-medium bg-rose-600 hover:bg-rose-700 text-white transition-colors"
            >
              Sim, reiniciar
            </button>
          </div>
        </motion.div>
      </div>
    )}
  </AnimatePresence>
);

// Função para tocar som de "Ding"
const playBeepSound = () => {
  try {
    const ctx = new AudioContext();
    
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    
    osc.type = 'sine';
    // Frequência de um "Ding" agradável
    osc.frequency.setValueAtTime(880, ctx.currentTime); 
    osc.frequency.exponentialRampToValueAtTime(1760, ctx.currentTime + 0.1); 
    
    gain.gain.setValueAtTime(0.3, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.1);
    
    osc.connect(gain);
    gain.connect(ctx.destination);
    
    osc.start();
    osc.stop(ctx.currentTime + 0.15);
  } catch (e) {
    console.log("Áudio não suportado ou bloqueado pelo navegador.");
  }
};

const BINGO_LETTERS = [
  { letter: 'B', min: 1, max: 15, color: 'bg-blue-600' },
  { letter: 'I', min: 16, max: 30, color: 'bg-rose-600' },
  { letter: 'N', min: 31, max: 45, color: 'bg-emerald-600' },
  { letter: 'G', min: 46, max: 60, color: 'bg-amber-500' },
  { letter: 'O', min: 61, max: 75, color: 'bg-purple-600' }
];

const LOCAL_STORAGE_KEY = 'bingo_escola_carolina_v1';

const App = () => {
  const router = useRouter();
  // State Management
  const [drawnNumbers, setDrawnNumbers] = useState<number[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isResetModalOpen, setIsResetModalOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState(new Date());

  const [showWelcome, setShowWelcome] = useState(true); 

  // Relógio
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
  const seen = localStorage.getItem("welcome_seen");

  if (!seen) {
      setShowWelcome(true);
      localStorage.setItem("welcome_seen", "true");
    } else {
      setShowWelcome(false);
    }
  }, []);

  // Load from LocalStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        setDrawnNumbers(JSON.parse(saved));
      }
    } catch (e) {
      console.error("Erro ao carregar dados do bingo", e);
    }
    setIsLoaded(true);
  }, []);

  // Save to LocalStorage whenever drawnNumbers changes
  useEffect(() => {
    if (isLoaded) {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(drawnNumbers));
    }
  }, [drawnNumbers, isLoaded]);

  // Handlers
  const handleToggleNumber = (num: number) => {
    playBeepSound(); // Toca o som ao clicar
    
    setDrawnNumbers((prev: number[]) => {
      if (prev.includes(num)) {
        // Remove number if already drawn (Undo)
        return prev.filter(n => n !== num);
      } else {
        // Add number to the end of the list
        return [...prev, num];
      }
    });
  };

  const handleResetGame = () => {
    setDrawnNumbers([]);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  };

  const lastDrawn = drawnNumbers.length > 0 ? drawnNumbers[drawnNumbers.length - 1] : null;

  // Prevent rendering flash before local storage loads
  if (!isLoaded) return <div className="min-h-screen bg-slate-50 flex items-center justify-center"><div className="animate-spin rounded-full h-12 w-12 border-4 border-yellow-500 border-t-transparent"></div></div>;

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 font-sans selection:bg-yellow-500 selection:text-slate-900">
      <GlobalStyles />
      <WelcomeModal
        isOpen={showWelcome}
        onClose={() => setShowWelcome(false)}
      />
      <ConfirmModal 
        isOpen={isResetModalOpen}
        onClose={() => setIsResetModalOpen(false)}
        onConfirm={handleResetGame}
        title="Reiniciar Bingo?"
        message="Tem certeza que deseja apagar todo o histórico e iniciar um novo jogo? Esta ação não pode ser desfeita."
      />

      {/* Header Institucional */}
      <header className="bg-slate-900 text-white py-4 shadow-lg relative z-10 min-h-[80px]">
        <div className="container mx-auto px-4 lg:px-8 max-w-7xl flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
          <div className="flex items-center gap-3">
              <Image src="/img/logo.png" alt="Logo" width={60} height={60} className="w-10 h-10 sm:w-[60px] sm:h-[60px] rounded-full object-cover" />
            <div className="flex flex-col">
              <span className="font-poppins font-bold leading-none text-xl text-white tracking-tight">E.M. Carolina</span>
              <span className="text-sm text-yellow-400 font-medium">Moreira da Silva</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Relógio */}
            <Clock />

            {/* Badge Beneficente */}
            <div className="hidden md:flex items-center gap-2 bg-slate-800 px-4 py-2 rounded-full border border-slate-700">
              <Heart size={16} className="text-rose-500 fill-rose-500" />
              <span className="text-sm font-medium text-slate-300">Ação Beneficente</span>
            </div>

            {/* Badge Sair */}
            <div className="hidden md:flex">
              <button
                onClick={() => router.push("/")}
                className="flex items-center gap-2 bg-rose-600 hover:bg-rose-700 active:scale-95 transition-all px-4 py-2 rounded-full shadow-md shadow-rose-500/20"
                >
                <LogOut size={16} className="text-white" />
                <span className="text-sm font-medium text-white">
                  SAIR
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <main className="flex-grow container mx-auto px-4 lg:px-8 max-w-7xl pt-8 lg:pt-12 pb-12">
        
        {/* Info Section */}
        <FadeIn>
          <div className="bg-white rounded-2xl p-6 lg:p-8 shadow-sm border border-slate-200 mb-8 flex flex-col md:flex-row gap-6 items-center justify-between">
            <div className="flex-1">
              <h1 className="text-3xl lg:text-4xl font-bold font-poppins text-slate-900 mb-2">
                Bem vindo ao Bingo!
              </h1>
              <p className="text-slate-600 flex items-center gap-2 text-lg">
                <Info size={20} className="text-emerald-600" />
                Marque os números sorteados e acompanhe o progresso do jogo em tempo real! Bom Jogo!
              </p>
            </div>
            <div className="flex gap-4 w-full md:w-auto">
              <div className="bg-emerald-50 border border-emerald-100 rounded-xl p-4 flex-1 md:w-56 flex flex-col items-center justify-center text-center">
                <span className="text-sm text-emerald-600 font-bold mb-1 uppercase tracking-wider">Sorteados</span>
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold font-poppins text-slate-900">{drawnNumbers.length}</span>
                  <span className="text-lg text-slate-500 font-medium">/ 75</span>
                </div>
              </div>
            </div>
          </div>
        </FadeIn>

        {/* Game Layout */}
        <div className="grid lg:grid-cols-12 gap-8">
          
          {/* Left Column: Bingo Board & Rodada Info */}
          <div className="lg:col-span-8 flex flex-col gap-6">
            <FadeIn delay={0.1} className="bg-white rounded-3xl p-4 lg:p-6 shadow-sm border border-slate-200 overflow-x-auto custom-scrollbar">
              <div className="min-w-[600px] w-full">
                {BINGO_LETTERS.map((row) => (
                  <div key={row.letter} className="flex mb-2 md:mb-3 last:mb-0 items-center gap-2 md:gap-3">
                    {/* Row Letter (Tamanho Ajustado) */}
                    <div className={`${row.color} w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 rounded-xl flex items-center justify-center text-white font-poppins font-black text-2xl md:text-3xl shadow-md shrink-0`}>
                      {row.letter}
                    </div>
                    
                    {/* Numbers (Tamanho Ajustado e Responsivo) */}
                    <div className="flex gap-1 sm:gap-1.5 md:gap-2 w-full">
                      {Array.from({ length: 15 }, (_, i) => row.min + i).map((num) => {
                        const isDrawn = drawnNumbers.includes(num);
                        const isLast = lastDrawn === num;
                        
                        return (
                          <motion.button
                            key={num}
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => handleToggleNumber(num)}
                            className={`
                              relative h-12 sm:h-14 md:h-16 rounded-lg flex items-center justify-center font-bold text-sm sm:text-base md:text-lg transition-all duration-200 flex-1
                              ${isDrawn 
                                ? 'bg-yellow-400 text-slate-900 shadow-[inset_0_-3px_0_rgba(0,0,0,0.1)] border border-yellow-500' 
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 border border-transparent'}
                              ${isLast ? 'ring-2 ring-yellow-400 ring-offset-1 ring-offset-white z-10' : ''}
                            `}
                          >
                            {num}
                            {/* Inner glow for drawn numbers */}
                            {isDrawn && <div className="absolute inset-0 rounded-lg bg-gradient-to-b from-white/30 to-transparent"></div>}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </FadeIn>

            {/* Novo Card de Informação Abaixo da Tabela */}
            <FadeIn delay={0.15}>
              <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-3xl p-6 lg:p-8 shadow-lg text-white flex flex-col md:flex-row items-center justify-between gap-6 overflow-hidden relative">
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-yellow-500 rounded-full blur-3xl opacity-10 -translate-y-1/2 translate-x-1/2"></div>
                
                <div className="flex items-center gap-4 relative z-10">
                    <Image src="/img/logo.png" alt="Logo" width={60} height={60} className="w-15 h-15 rounded-full object-cover" />
                  <div>
                    <h2 className="text-xl lg:text-2xl font-bold font-poppins">Bingo Beneficente</h2>
                    <p className="text-slate-300 font-medium text-lg">E.M. Carolina Moreira da Silva</p>
                  </div>
                </div>

                <div className="flex items-center gap-3 bg-yellow-500 text-slate-900 px-6 py-3 rounded-2xl font-bold text-xl shadow-lg shadow-yellow-500/20 relative z-10">
                  <Diamond size={24} className="fill-slate-900" />
                  Rodada Diamante - 13:20hrs
                </div>
              </div>
            </FadeIn>
          </div>

          {/* Right Column: Controls & History */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Last Number Display */}
            <FadeIn delay={0.2} className="bg-slate-900 rounded-3xl p-8 shadow-xl text-center relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-yellow-500 rounded-full blur-3xl opacity-20 -translate-y-1/2 translate-x-1/2"></div>
              
              <h3 className="text-yellow-500 font-semibold uppercase tracking-widest text-sm mb-4 relative z-10">
                Último Número Sorteado
              </h3>
              
              <div className="flex justify-center items-center h-48 relative z-10">
                <AnimatePresence mode="popLayout">
                  {lastDrawn ? (
                    <motion.div
                      key={lastDrawn}
                      initial={{ scale: 0, opacity: 0, rotate: -15 }}
                      animate={{ scale: 1, opacity: 1, rotate: 0 }}
                      exit={{ scale: 0, opacity: 0, y: -50 }}
                      transition={{ type: "spring", stiffness: 300, damping: 20 }}
                      className="w-40 h-40 bg-white rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(234,179,8,0.4)] border-8 border-yellow-400"
                    >
                      <span className="text-7xl font-black font-poppins text-slate-900">
                        {lastDrawn}
                      </span>
                    </motion.div>
                  ) : (
                    <div className="text-slate-500 flex flex-col items-center">
                      <Trophy size={56} className="mb-4 opacity-50 text-slate-400" />
                      <p className="text-lg">Aguardando o 1º sorteio...</p>
                    </div>
                  )}
                </AnimatePresence>
              </div>
            </FadeIn>

            {/* History Panel */}
            <FadeIn delay={0.3} className="bg-white rounded-3xl p-6 shadow-sm border border-slate-200 flex flex-col flex-grow min-h-[350px]">
              <div className="flex items-center justify-between mb-4 pb-4 border-b border-slate-100">
                <h3 className="font-bold font-poppins text-slate-900 flex items-center gap-2 text-lg">
                  <History size={22} className="text-blue-500" />
                  Histórico de Chamadas
                </h3>
                <span className="bg-slate-100 text-slate-600 text-xs px-3 py-1.5 rounded-lg font-bold">
                  Mais recentes
                </span>
              </div>
              
              <div className="flex-1 overflow-y-auto custom-scrollbar pr-2 max-h-[350px]">
                {drawnNumbers.length === 0 ? (
                  <div className="h-full flex items-center justify-center text-slate-400 text-base">
                    Nenhum número marcado ainda.
                  </div>
                ) : (
                  <div className="flex flex-wrap gap-2">
                    {/* Render history in reverse order (newest first) */}
                    {[...drawnNumbers].reverse().map((num, index) => (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        key={`${num}-${index}`}
                        className={`
                          w-12 h-12 lg:w-14 lg:h-14 rounded-xl flex items-center justify-center font-bold text-xl
                          ${index === 0 
                            ? 'bg-yellow-400 text-slate-900 shadow-md ring-2 ring-yellow-500 ring-offset-1' 
                            : 'bg-slate-100 text-slate-600 border border-slate-200'}
                        `}
                      >
                        {num}
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>
            </FadeIn>

            {/* Action Buttons */}
            <FadeIn delay={0.4}>
              <button
                onClick={() => setIsResetModalOpen(true)}
                disabled={drawnNumbers.length === 0}
                className={`w-full py-5 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all text-lg ${
                  drawnNumbers.length === 0 
                    ? 'bg-slate-100 text-slate-400 cursor-not-allowed'
                    : 'bg-rose-100 text-rose-600 hover:bg-rose-600 hover:text-white shadow-sm hover:shadow-md'
                }`}
              >
                <RotateCcw size={22} />
                Reiniciar Novo Jogo
              </button>
            </FadeIn>

          </div>
        </div>
      </main>

      {/* Novo Footer Adicionado */}
      <footer className="bg-slate-900 border-t border-slate-800 py-8 mt-auto">
        <div className="container mx-auto px-4 max-w-7xl flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Image src="/img/logo.png" alt="Logo" width={40} height={40} className="w-10 h-10 rounded-full object-cover" />
            <span className="font-poppins font-bold text-white text-lg tracking-wide">E.M. Carolina Moreira da Silva</span>
          </div>
          <div className="text-slate-400 text-sm font-medium text-center md:text-right">
            <p>© {new Date().getFullYear()} - Sistema de Bingo.</p>
            <p className="mt-1">Desenvolvido pela <a href="https://scripthadder.com.br" className="text-yellow-500 hover:underline">ScriptHadder</a>.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;