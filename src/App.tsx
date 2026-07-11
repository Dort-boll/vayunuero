import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sidebar } from './components/Sidebar';
import { AIChatPanel } from './components/AIChatPanel';
import { BrainVizPanel } from './components/BrainVizPanel';
import { ResearchAnalyzer } from './components/ResearchAnalyzer';
import { AGILoop } from './components/AGILoop';
import { NeuralBackground } from './components/NeuralBackground';
import { Brain, Sparkles, Zap, ShieldCheck, User } from 'lucide-react';
import { puter } from './lib/puter';
import { IntroPage } from './components/IntroPage';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isInitialized, setIsInitialized] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);

  useEffect(() => {
    const checkPuter = setInterval(() => {
      if (window.puter) {
        clearInterval(checkPuter);
        // Puter is available, we can initialize
        setIsInitialized(true);
      }
    }, 100);
    
    // Fallback in case puter takes too long or fails to load
    const fallback = setTimeout(() => {
      setIsInitialized(true);
    }, 3000);

    return () => {
      clearInterval(checkPuter);
      clearTimeout(fallback);
    };
  }, []);

  if (!isInitialized) {
    return (
      <div className="h-screen w-screen bg-vayu-bg flex flex-col items-center justify-center gap-8 relative overflow-hidden">
        <div className="morphing-blob w-96 h-96 bg-vayu-blue top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
        <div className="morphing-blob w-80 h-80 bg-vayu-purple top-1/3 left-1/3" />
        
        <motion.div
          animate={{ 
            scale: [1, 1.05, 1],
            rotate: [0, 2, -2, 0]
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="w-32 h-32 rounded-[2.5rem] bg-gradient-to-br from-vayu-blue to-vayu-purple flex items-center justify-center shadow-[0_0_50px_rgba(0,210,255,0.3)] z-10"
        >
          <Brain className="w-16 h-16 text-white" />
        </motion.div>
        
        <div className="text-center space-y-4 z-10">
          <h1 className="text-3xl font-display font-bold tracking-tighter neon-text-blue">VAYU AGI</h1>
          <div className="flex items-center justify-center gap-3 text-vayu-blue/60 font-mono text-xs uppercase tracking-[0.3em]">
            <div className="w-1 h-1 bg-vayu-blue rounded-full animate-ping" />
            <span>Neural Core Syncing</span>
          </div>
        </div>
      </div>
    );
  }

  if (!hasEntered) {
    return <IntroPage onEnter={() => setHasEntered(true)} />;
  }

  return (
    <div className="h-screen w-screen flex bg-vayu-bg relative overflow-hidden selection:bg-vayu-blue/30 selection:text-vayu-blue">
      <NeuralBackground />
      <div className="noise-overlay" />
      
      {/* Morphing Blobs for atmosphere */}
      <div className="morphing-blob w-[500px] h-[500px] bg-vayu-blue/20 -top-48 -left-48" />
      <div className="morphing-blob w-[400px] h-[400px] bg-vayu-purple/20 -bottom-48 -right-48" />

      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="flex-1 flex flex-col min-w-0 z-10 relative">
        {/* Top Bar */}
        <header className="h-20 flex items-center justify-between px-6 lg:px-10">
          <div className="flex items-center gap-6">
            <div className="lg:hidden w-10 h-10 rounded-xl bg-vayu-blue/20 flex items-center justify-center">
              <Brain className="w-6 h-6 text-vayu-blue" />
            </div>
            <div className="hidden sm:flex items-center gap-3 px-4 py-2 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider">Neural Link Active</span>
            </div>
          </div>

          <div className="flex items-center gap-4 lg:gap-8">
            <div className="hidden md:flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-vayu-blue animate-pulse" />
              <span className="text-[10px] font-mono text-white/40 uppercase">Sync: 99.9%</span>
            </div>
            <div className="flex items-center gap-3">
              <button className="p-3 rounded-2xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] transition-all group">
                <Sparkles className="w-5 h-5 text-vayu-purple group-hover:scale-110 transition-transform" />
              </button>
              <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-vayu-blue to-vayu-purple p-[1px]">
                <div className="w-full h-full rounded-[0.9rem] bg-vayu-bg flex items-center justify-center">
                  <User className="w-5 h-5 text-white/80" />
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="flex-1 p-6 lg:p-10 overflow-y-auto scrollbar-hide pb-32 lg:pb-10">
          <AnimatePresence mode="wait">
            {activeTab === 'dashboard' && (
              <motion.div
                key="dashboard"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ type: "spring", damping: 25, stiffness: 100 }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-8 h-full"
              >
                {/* Left Column: Chat */}
                <div className="lg:col-span-4 h-[600px] lg:h-full">
                  <AIChatPanel />
                </div>

                {/* Middle Column: Viz & Analyzer */}
                <div className="lg:col-span-5 flex flex-col gap-8 h-full">
                  <div className="flex-[1.2] min-h-[350px]">
                    <BrainVizPanel />
                  </div>
                  <div className="flex-1 min-h-[300px]">
                    <ResearchAnalyzer />
                  </div>
                </div>

                {/* Right Column: Loop & Stats */}
                <div className="lg:col-span-3 h-[600px] lg:h-full">
                  <AGILoop />
                </div>
              </motion.div>
            )}

            {activeTab === 'lab' && (
              <motion.div
                key="lab"
                initial={{ opacity: 0, x: 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -50 }}
                className="grid grid-cols-1 lg:grid-cols-2 gap-8 h-full"
              >
                <AIChatPanel />
                <ResearchAnalyzer />
              </motion.div>
            )}

            {activeTab === 'agi' && (
              <motion.div
                key="agi"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                className="h-full flex flex-col gap-8"
              >
                <div className="flex-1">
                  <AGILoop />
                </div>
                <div className="h-1/3">
                  <BrainVizPanel />
                </div>
              </motion.div>
            )}
            
            {['graph', 'vault'].includes(activeTab) && (
              <motion.div
                key="placeholder"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="h-full flex items-center justify-center glass-panel"
              >
                <div className="text-center space-y-6">
                  <div className="w-24 h-24 rounded-[2rem] bg-white/[0.03] border border-white/10 flex items-center justify-center mx-auto">
                    <Brain className="w-12 h-12 text-vayu-blue/40" />
                  </div>
                  <div className="space-y-2">
                    <h2 className="text-2xl font-display font-bold uppercase tracking-widest text-white/80">Module Mapping...</h2>
                    <p className="text-sm font-mono text-white/30">Neural pathways for this section are still being synthesized.</p>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
