import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Cpu, Database, Layers, Sparkles } from 'lucide-react';

const codeSnippets = [
  { lang: 'python', label: 'algorithm.py', code: 'def solve_puzzle(grid):\n    # Backtracking Solver\n    return optimize_solution(grid)' },
  { lang: 'javascript', label: 'app.jsx', code: 'const App = () => {\n  return <FullStackPortfolio />;\n};' },
  { lang: 'sql', label: 'analytics.db', code: 'SELECT crime_trend, count\nFROM dataset GROUP BY pattern;' }
];

const HeroVisual = () => {
  const [snippetIndex, setSnippetIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setSnippetIndex((prev) => (prev + 1) % codeSnippets.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const currentSnippet = codeSnippets[snippetIndex];

  return (
    <div className="relative w-full max-w-lg mx-auto flex items-center justify-center p-4">
      {/* Outer spinning aura gradient glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary/30 via-secondary/30 to-blue-400/30 rounded-3xl blur-2xl animate-pulse -z-10" />

      {/* Main Glassmorphism Cyber Terminal Graphic */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        whileHover={{ rotateY: 5, rotateX: -5, scale: 1.02 }}
        className="w-full glass-card border border-white/15 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-2xl bg-slate-950/80 transform-gpu transition-all duration-300"
      >
        {/* IDE Header Bar */}
        <div className="bg-slate-900/90 px-4 py-3 border-b border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-red-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-yellow-500/80 inline-block" />
            <span className="w-3 h-3 rounded-full bg-green-500/80 inline-block" />
          </div>
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <Terminal size={14} className="text-primary" />
            <span>{currentSnippet.label}</span>
          </div>
          <div className="flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-primary animate-ping" />
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-mono">LIVE</span>
          </div>
        </div>

        {/* Code Content Body */}
        <div className="p-6 font-mono text-sm leading-relaxed text-left min-h-[160px] flex flex-col justify-between">
          <motion.div
            key={snippetIndex}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 10 }}
            transition={{ duration: 0.4 }}
          >
            <div className="text-slate-500 text-xs mb-2">// Executing algorithm pipeline...</div>
            <pre className="text-slate-200 overflow-x-auto whitespace-pre-wrap">
              <span className="text-secondary font-bold">import</span> analytics, machine_learning{"\n"}
              <span className="text-blue-400">{currentSnippet.code}</span>
            </pre>
          </motion.div>

          <div className="pt-4 mt-4 border-t border-white/5 flex items-center justify-between text-xs text-slate-400">
            <div className="flex items-center gap-2">
              <Cpu size={14} className="text-secondary" />
              <span>Execution Speed: <strong className="text-emerald-400">0.04ms</strong></span>
            </div>
            <div className="flex items-center gap-1 text-primary">
              <Sparkles size={14} />
              <span>Optimized</span>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Floating Graphic Badge 1 (Top Right) */}
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-4 -right-4 glass-card px-4 py-2.5 rounded-xl border border-primary/40 bg-slate-900/90 shadow-xl flex items-center gap-3"
      >
        <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center text-primary">
          <Layers size={18} />
        </div>
        <div className="text-left">
          <p className="text-[10px] uppercase tracking-wider text-slate-400">Full-Stack</p>
          <p className="text-xs font-bold text-white">React & Python</p>
        </div>
      </motion.div>

      {/* Floating Graphic Badge 2 (Bottom Left) */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute -bottom-4 -left-4 glass-card px-4 py-2.5 rounded-xl border border-secondary/40 bg-slate-900/90 shadow-xl flex items-center gap-3"
      >
        <div className="w-8 h-8 rounded-lg bg-secondary/20 flex items-center justify-center text-secondary">
          <Database size={18} />
        </div>
        <div className="text-left">
          <p className="text-[10px] uppercase tracking-wider text-slate-400">Data Analytics</p>
          <p className="text-xs font-bold text-white">Data Science</p>
        </div>
      </motion.div>
    </div>
  );
};

export default HeroVisual;
