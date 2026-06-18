"use client";

import confetti from "canvas-confetti";
import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";

const WelcomeModal = ({ isOpen, onClose }: any) => {
  useEffect(() => {
    if (isOpen) {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
      });

      setTimeout(() => {
        confetti({
          particleCount: 60,
          spread: 120,
          origin: { y: 0.7 },
        });
      }, 300);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
          
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900"
          />

          <motion.div
            initial={{ scale: 0.5, opacity: 0, rotate: -5 }}
            animate={{ scale: 1, opacity: 1, rotate: 0 }}
            exit={{ scale: 0.5, opacity: 0 }}
            className="relative bg-white rounded-3xl shadow-2xl p-10 max-w-md w-full text-center z-10"
          >
            <h1 className="text-4xl font-black text-slate-900 mb-2">
              🎉 Bem-vindo!
            </h1>

            <p className="text-slate-600 mb-6">
              O bingo está prestes a começar.
            </p>

            <button
              onClick={onClose}
              className="bg-yellow-500 hover:bg-yellow-600 text-slate-900 font-bold px-6 py-3 rounded-xl"
            >
              Entrar 🚀
            </button>
          </motion.div>

        </div>
      )}
    </AnimatePresence>
  );
};

export default WelcomeModal;