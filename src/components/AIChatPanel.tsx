import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, User, Bot, Sparkles, Brain, Zap, MessageSquare, Mic, Volume2 } from 'lucide-react';
import { AGENTS } from '../constants';
import { Message } from '../types';
import { ai } from '../lib/puter';
import { cn } from '../lib/utils';
import { GlassCard } from './GlassCard';

export const AIChatPanel: React.FC = () => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [activeAgentId, setActiveAgentId] = useState(AGENTS[0].id);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTo({
        top: scrollRef.current.scrollHeight,
        behavior: 'smooth'
      });
    }
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMsg: Message = {
      id: Date.now().toString(),
      agentId: 'user',
      text: input,
      timestamp: Date.now(),
      type: 'user'
    };

    setMessages(prev => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    try {
      const agent = AGENTS.find(a => a.id === activeAgentId)!;
      const response = await ai.chat(`${agent.systemInstruction}\n\nUser: ${input}`, {
        model: 'gpt-4o'
      });

      const agentMsg: Message = {
        id: (Date.now() + 1).toString(),
        agentId: activeAgentId,
        text: response.toString(),
        timestamp: Date.now(),
        type: 'agent'
      };

      setMessages(prev => [...prev, agentMsg]);
      
      // Optional: Text to speech for AGI feel
      // await ai.txt2speech(response.toString());
    } catch (error) {
      console.error('AI Chat Error:', error);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <GlassCard className="flex flex-col h-full overflow-hidden" tilt={false}>
      {/* Header */}
      <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-vayu-blue/10 border border-vayu-blue/20">
            <MessageSquare className="w-5 h-5 text-vayu-blue" />
          </div>
          <div>
            <h3 className="text-base font-bold font-display tracking-tight">Neural Interface</h3>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Multi-Agent Core</p>
            </div>
          </div>
        </div>
        
        <div className="flex gap-2">
          {AGENTS.map(agent => (
            <button
              key={agent.id}
              onClick={() => setActiveAgentId(agent.id)}
              className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center transition-all border relative group",
                activeAgentId === agent.id 
                  ? "border-white/20 bg-white/10 scale-110" 
                  : "border-transparent opacity-40 hover:opacity-100 hover:bg-white/5"
              )}
              title={agent.name}
            >
              <Brain className="w-5 h-5" style={{ color: agent.color }} />
              {activeAgentId === agent.id && (
                <motion.div
                  layoutId="agent-glow"
                  className="absolute inset-0 rounded-xl blur-md -z-10 opacity-50"
                  style={{ backgroundColor: agent.color }}
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Messages */}
      <div ref={scrollRef} className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide">
        {messages.length === 0 && (
          <div className="h-full flex flex-col items-center justify-center text-center px-8 space-y-4">
            <div className="w-16 h-16 rounded-[2rem] bg-vayu-blue/5 border border-vayu-blue/10 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-vayu-blue/40" />
            </div>
            <div className="space-y-1">
              <p className="text-sm font-medium text-white/60">Neural link established.</p>
              <p className="text-xs text-white/30 font-mono uppercase tracking-widest">Awaiting research parameters...</p>
            </div>
          </div>
        )}
        
        <AnimatePresence initial={false}>
          {messages.map((msg) => {
            const agent = AGENTS.find(a => a.id === msg.agentId);
            const isUser = msg.type === 'user';
            
            return (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                className={cn(
                  "flex gap-4 max-w-[90%]",
                  isUser ? "ml-auto flex-row-reverse" : "mr-auto"
                )}
              >
                <div className={cn(
                  "w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border border-white/10 shadow-lg",
                  isUser ? "bg-white/5" : "bg-black/40"
                )}>
                  {isUser ? <User className="w-5 h-5 text-vayu-blue" /> : <Bot className="w-5 h-5" style={{ color: agent?.color }} />}
                </div>
                
                <div className={cn(
                  "p-4 rounded-3xl text-sm leading-relaxed shadow-xl relative group",
                  isUser 
                    ? "bg-vayu-blue/10 text-vayu-blue border border-vayu-blue/20 rounded-tr-none" 
                    : "bg-white/[0.03] border border-white/10 rounded-tl-none"
                )}>
                  {!isUser && (
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-[10px] font-bold uppercase tracking-widest opacity-50" style={{ color: agent?.color }}>
                        {agent?.name}
                      </span>
                      <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Volume2 className="w-3 h-3 cursor-pointer hover:text-white" />
                      </div>
                    </div>
                  )}
                  <TypewriterText text={msg.text} isUser={isUser} />
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
        
        {isTyping && (
          <div className="flex gap-4 mr-auto">
            <div className="w-10 h-10 rounded-xl bg-black/40 border border-white/10 flex items-center justify-center">
              <Zap className="w-5 h-5 text-yellow-400 animate-pulse" />
            </div>
            <div className="bg-white/[0.03] border border-white/10 p-4 rounded-3xl rounded-tl-none">
              <div className="flex gap-1.5">
                <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1 }} className="w-1.5 h-1.5 bg-vayu-blue rounded-full" />
                <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.2 }} className="w-1.5 h-1.5 bg-vayu-blue rounded-full" />
                <motion.div animate={{ scale: [1, 1.5, 1] }} transition={{ repeat: Infinity, duration: 1, delay: 0.4 }} className="w-1.5 h-1.5 bg-vayu-blue rounded-full" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Input */}
      <div className="p-6 bg-white/[0.02] border-t border-white/10">
        <div className="relative group">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder={`Neural command for ${AGENTS.find(a => a.id === activeAgentId)?.name}...`}
            className="w-full bg-black/40 border border-white/10 rounded-2xl py-4 pl-6 pr-24 text-sm focus:outline-none focus:border-vayu-blue/40 transition-all focus:ring-1 focus:ring-vayu-blue/20"
          />
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
            <button className="p-2.5 rounded-xl text-white/30 hover:text-vayu-blue hover:bg-vayu-blue/10 transition-all">
              <Mic className="w-4 h-4" />
            </button>
            <button
              onClick={handleSend}
              disabled={!input.trim() || isTyping}
              className="p-2.5 rounded-xl bg-vayu-blue text-black hover:bg-vayu-blue/80 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-vayu-blue/20"
            >
              <Send className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </GlassCard>
  );
};

const TypewriterText: React.FC<{ text: string, isUser: boolean }> = ({ text, isUser }) => {
  const [displayedText, setDisplayedText] = useState(isUser ? text : '');
  
  useEffect(() => {
    if (isUser) return;
    
    let i = 0;
    const interval = setInterval(() => {
      setDisplayedText(text.slice(0, i));
      i++;
      if (i > text.length) clearInterval(interval);
    }, 10);
    
    return () => clearInterval(interval);
  }, [text, isUser]);

  return <div className="whitespace-pre-wrap">{displayedText}</div>;
};
