import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, Terminal, Cpu, Database, Network, Activity, Zap } from 'lucide-react';
import { ai, kv } from '../lib/puter';
import { cn } from '../lib/utils';
import { GlassCard } from './GlassCard';

export const AGILoop: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [logs, setLogs] = useState<{ id: string; text: string; type: 'info' | 'ai' | 'success' }[]>([]);
  const [stats, setStats] = useState({
    thoughts: 0,
    synapses: 0,
    knowledge: 0
  });

  const addLog = useCallback((text: string, type: 'info' | 'ai' | 'success' = 'info') => {
    setLogs(prev => [{ id: Date.now().toString(), text, type }, ...prev].slice(0, 50));
  }, []);

  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isActive) {
      addLog('AGI Autonomous Loop Initiated', 'success');
      
      interval = setInterval(async () => {
        try {
          const topics = ['neuroplasticity', 'quantum consciousness', 'synaptic pruning', 'cortical columns', 'dopaminergic pathways'];
          const topic = topics[Math.floor(Math.random() * topics.length)];
          
          addLog(`Analyzing ${topic}...`, 'info');
          
          const thought = await ai.chat(`As a Meta AGI Supervisor, generate a single profound research question about ${topic}. Keep it under 20 words.`);
          addLog(`THOUGHT: ${thought}`, 'ai');
          
          setStats(prev => ({
            thoughts: prev.thoughts + 1,
            synapses: prev.synapses + Math.floor(Math.random() * 100),
            knowledge: prev.knowledge + 1
          }));

          await kv.set(`thought_${Date.now()}`, { topic, thought });
          
        } catch (error) {
          console.error('AGI Loop Error:', error);
        }
      }, 10000);
    } else {
      if (logs.length > 0) addLog('AGI Loop Paused', 'info');
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isActive, addLog, logs.length]);

  return (
    <GlassCard className="flex flex-col h-full overflow-hidden">
      <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-vayu-purple/10 border border-vayu-purple/20">
            <Activity className="w-5 h-5 text-vayu-purple" />
          </div>
          <div>
            <h3 className="text-base font-bold font-display tracking-tight">AGI Loop</h3>
            <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Autonomous Engine</p>
          </div>
        </div>
        
        <button
          onClick={() => setIsActive(!isActive)}
          className={cn(
            "flex items-center gap-2 px-5 py-2.5 rounded-2xl font-bold text-[10px] tracking-widest transition-all shadow-lg",
            isActive 
              ? "bg-red-500/10 text-red-400 border border-red-500/20 hover:bg-red-500/20" 
              : "bg-vayu-blue text-black hover:bg-vayu-blue/80 shadow-vayu-blue/20"
          )}
        >
          {isActive ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          {isActive ? 'HALT' : 'INIT'}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-4 p-6 border-b border-white/10 bg-black/20">
        <div className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.02] border border-white/10 relative group overflow-hidden">
          <div className="space-y-1 relative z-10">
            <div className="flex items-center gap-2 text-vayu-blue">
              <Cpu className="w-3 h-3" />
              <span className="text-[9px] font-mono uppercase tracking-widest">Thoughts</span>
            </div>
            <div className="text-2xl font-display font-bold">{stats.thoughts}</div>
          </div>
          <Zap className="w-8 h-8 text-vayu-blue/10 absolute -right-2 -bottom-2 group-hover:scale-125 transition-transform" />
        </div>
        
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10">
            <div className="flex items-center gap-2 text-vayu-purple mb-1">
              <Network className="w-3 h-3" />
              <span className="text-[9px] font-mono uppercase tracking-widest">Synapses</span>
            </div>
            <div className="text-lg font-display font-bold">{stats.synapses}</div>
          </div>
          <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/10">
            <div className="flex items-center gap-2 text-emerald-400 mb-1">
              <Database className="w-3 h-3" />
              <span className="text-[9px] font-mono uppercase tracking-widest">Knowledge</span>
            </div>
            <div className="text-lg font-display font-bold">{stats.knowledge}</div>
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 font-mono text-[10px] space-y-3 bg-black/40 scrollbar-hide">
        <div className="flex items-center gap-2 text-white/20 mb-4 border-b border-white/5 pb-2">
          <Terminal className="w-3 h-3" />
          <span className="tracking-widest">SYSTEM_LOGS_v1.0.4</span>
        </div>
        
        {logs.length === 0 && (
          <div className="text-white/10 italic animate-pulse">Awaiting loop activation...</div>
        )}
        
        <AnimatePresence initial={false}>
          {logs.map(log => (
            <motion.div 
              key={log.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className={cn(
                "flex gap-3 leading-relaxed",
                log.type === 'ai' ? "text-vayu-blue" : 
                log.type === 'success' ? "text-emerald-400" : "text-white/50"
              )}
            >
              <span className="opacity-20 shrink-0">[{new Date(parseInt(log.id)).toLocaleTimeString([], { hour12: false })}]</span>
              <span className="flex-1">{log.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </GlassCard>
  );
};
