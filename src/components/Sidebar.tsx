import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { LayoutDashboard, Brain, Database, Activity, Settings, LogOut, User, FlaskConical, Globe, Menu, X } from 'lucide-react';
import { cn } from '../lib/utils';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab }) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard' },
    { id: 'lab', icon: FlaskConical, label: 'AI Lab' },
    { id: 'graph', icon: Globe, label: 'Graph' },
    { id: 'vault', icon: Database, label: 'Vault' },
    { id: 'agi', icon: Activity, label: 'Loop' },
  ];

  return (
    <>
      {/* Mobile Bottom Nav */}
      <div className="lg:hidden fixed bottom-6 left-6 right-6 z-50">
        <div className="glass-panel px-6 py-4 flex items-center justify-between shadow-2xl">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "p-2 rounded-xl transition-all relative",
                activeTab === item.id ? "text-vayu-blue scale-110" : "text-white/40"
              )}
            >
              <item.icon className="w-6 h-6" />
              {activeTab === item.id && (
                <motion.div
                  layoutId="mobile-active-tab"
                  className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-vayu-blue rounded-full"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Desktop Sidebar */}
      <motion.div 
        animate={{ width: isCollapsed ? '80px' : '260px' }}
        className="hidden lg:flex h-full flex-col glass-panel rounded-none border-y-0 border-l-0 z-40 relative"
      >
        <div className="p-6 flex items-center gap-3 overflow-hidden">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-vayu-blue to-vayu-purple flex items-center justify-center shrink-0 shadow-lg shadow-vayu-blue/20">
            <Brain className="w-6 h-6 text-white" />
          </div>
          <AnimatePresence>
            {!isCollapsed && (
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                className="whitespace-nowrap"
              >
                <h1 className="text-lg font-display font-bold tracking-tight">VAYU AGI</h1>
                <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Neuroscience</p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-2 overflow-hidden">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all group relative",
                activeTab === item.id 
                  ? "bg-white/5 text-vayu-blue" 
                  : "text-white/40 hover:text-white hover:bg-white/[0.03]"
              )}
            >
              <item.icon className={cn(
                "w-5 h-5 transition-transform group-hover:scale-110 shrink-0",
                activeTab === item.id ? "text-vayu-blue" : ""
              )} />
              {!isCollapsed && <span className="text-sm font-medium whitespace-nowrap">{item.label}</span>}
              
              {activeTab === item.id && (
                <motion.div
                  layoutId="active-tab-indicator"
                  className="absolute left-0 w-1 h-6 bg-vayu-blue rounded-r-full"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-white/10 space-y-2 overflow-hidden">
          <button 
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-white/30 hover:text-white hover:bg-white/5 transition-all"
          >
            <Menu className="w-5 h-5 shrink-0" />
            {!isCollapsed && <span className="text-sm font-medium">Collapse</span>}
          </button>
          
          <div className="mt-4 p-3 rounded-2xl bg-white/[0.03] flex items-center gap-3 overflow-hidden">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-800 to-black flex items-center justify-center border border-white/10 shrink-0">
              <User className="w-5 h-5 text-white/70" />
            </div>
            {!isCollapsed && (
              <div className="overflow-hidden">
                <p className="text-xs font-bold truncate">Researcher_01</p>
                <p className="text-[10px] text-white/40 truncate">Level 4 Access</p>
              </div>
            )}
          </div>
        </div>
      </motion.div>
    </>
  );
};
