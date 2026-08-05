import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const LoadingScreen = ({ onComplete }) => {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 300);
          return 100;
        }
        return prev + 5;
      });
    }, 40);

    return () => clearInterval(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5, ease: 'easeInOut' }}
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#060814] text-white"
    >
      <div className="flex flex-col items-center gap-6">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="relative"
        >
          {/* Outer glowing aura ring */}
          <div className="absolute -inset-4 bg-gradient-to-r from-primary via-secondary to-blue-500 rounded-full blur-xl opacity-60 animate-pulse" />
          <div className="relative px-6 py-4 rounded-2xl bg-slate-900 border border-white/10 flex items-center justify-center text-xl font-bold tracking-tight text-white shadow-2xl">
            <span className="text-gradient">SIVA PRABHATH</span>
          </div>
        </motion.div>

        {/* Progress Bar Container */}
        <div className="w-48 h-1.5 bg-slate-900 border border-white/10 rounded-full overflow-hidden relative">
          <motion.div
            className="h-full bg-gradient-to-r from-primary via-secondary to-blue-400 rounded-full"
            style={{ width: `${progress}%` }}
            transition={{ ease: 'easeOut' }}
          />
        </div>

        <div className="flex items-center gap-2 font-mono text-xs text-slate-400">
          <span>LOADING PORTFOLIO</span>
          <span className="text-primary font-bold">{progress}%</span>
        </div>
      </div>
    </motion.div>
  );
};

export default LoadingScreen;
