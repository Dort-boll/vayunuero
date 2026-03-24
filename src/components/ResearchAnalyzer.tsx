import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Upload, Search, FileText, Zap, Sparkles, Brain, ChevronRight, Activity, BarChart3, Radar, AlertCircle, TrendingUp, Shield } from 'lucide-react';
import { ai } from '../lib/puter';
import { cn } from '../lib/utils';
import { GlassCard } from './GlassCard';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, 
  AreaChart, Area, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar as RadarArea,
  PieChart, Pie, Cell
} from 'recharts';

interface Anomaly {
  id: string;
  type: string;
  severity: 'low' | 'medium' | 'high';
  confidence: number;
  region: string;
}

interface AnalysisData {
  summary: string;
  healthScore: number;
  synapticDensity: { region: string; density: number }[];
  neuralActivity: { time: string; value: number }[];
  neurotransmitters: { subject: string; value: number; fullMark: number }[];
  anomalies: Anomaly[];
}

const DEFAULT_DATA: AnalysisData = {
  summary: "Awaiting neural scan data for deep synaptic analysis...",
  healthScore: 88,
  synapticDensity: [
    { region: 'Prefrontal', density: 65 },
    { region: 'Temporal', density: 45 },
    { region: 'Parietal', density: 55 },
    { region: 'Occipital', density: 40 },
    { region: 'Cerebellum', density: 75 },
  ],
  neuralActivity: Array.from({ length: 15 }, (_, i) => ({ time: `${i * 10}ms`, value: 30 + Math.random() * 40 })),
  neurotransmitters: [
    { subject: 'Dopamine', value: 120, fullMark: 150 },
    { subject: 'Serotonin', value: 98, fullMark: 150 },
    { subject: 'GABA', value: 86, fullMark: 150 },
    { subject: 'Glutamate', value: 99, fullMark: 150 },
    { subject: 'Acetylcholine', value: 85, fullMark: 150 },
  ],
  anomalies: [
    { id: '1', type: 'Synaptic Lag', severity: 'low', confidence: 0.92, region: 'Temporal Lobe' },
    { id: '2', type: 'Neural Spike', severity: 'medium', confidence: 0.85, region: 'Prefrontal Cortex' }
  ]
};

export const ResearchAnalyzer: React.FC = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [data, setData] = useState<AnalysisData>(DEFAULT_DATA);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [activeViz, setActiveViz] = useState<'activity' | 'density' | 'radar'>('activity');
  const [isSimulating, setIsSimulating] = useState(false);
  const simulationIntervalRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (simulationIntervalRef.current) clearInterval(simulationIntervalRef.current);
    };
  }, []);

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImageUrl(url);
      analyzeImage(file);
    }
  };

  const analyzeImage = async (file: File) => {
    setIsAnalyzing(true);
    try {
      const prompt = `
        Analyze this hypothetical brain scan for neural anomalies. 
        Return a JSON object with the following structure:
        {
          "summary": "A detailed scientific summary string",
          "healthScore": number (0-100),
          "synapticDensity": [{"region": "string", "density": number}],
          "neuralActivity": [{"time": "string", "value": number}],
          "neurotransmitters": [{"subject": "string", "value": number, "fullMark": 150}],
          "anomalies": [{"id": "string", "type": "string", "severity": "low|medium|high", "confidence": number, "region": "string"}]
        }
        Ensure the JSON is valid and the summary is professional.
      `;
      
      const response = await ai.chat(prompt);
      const text = response.toString();
      
      try {
        const jsonMatch = text.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          const parsed = JSON.parse(jsonMatch[0]);
          setData(parsed);
        } else {
          setData({ ...DEFAULT_DATA, summary: text });
        }
      } catch (e) {
        setData({ ...DEFAULT_DATA, summary: text });
      }
    } catch (error) {
      console.error('Analysis Error:', error);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const simulateEvolution = useCallback(() => {
    setIsSimulating(true);
    simulationIntervalRef.current = setInterval(() => {
      setData(prev => ({
        ...prev,
        neuralActivity: [...prev.neuralActivity.slice(1), { 
          time: `${Date.now() % 1000}ms`, 
          value: Math.max(10, Math.min(100, prev.neuralActivity[prev.neuralActivity.length - 1].value + (Math.random() - 0.5) * 20))
        }]
      }));
    }, 100);

    setTimeout(() => {
      if (simulationIntervalRef.current) {
        clearInterval(simulationIntervalRef.current);
        simulationIntervalRef.current = null;
      }
      setIsSimulating(false);
    }, 3000);
  }, []);

  const healthData = [
    { name: 'Health', value: data.healthScore },
    { name: 'Remaining', value: 100 - data.healthScore }
  ];

  return (
    <GlassCard className="flex flex-col h-full overflow-hidden">
      <div className="p-6 border-b border-white/10 flex items-center justify-between bg-white/[0.02]">
        <div className="flex items-center gap-4">
          <div className="p-3 rounded-2xl bg-emerald-500/10 border border-emerald-500/20">
            <Search className="w-5 h-5 text-emerald-400" />
          </div>
          <div>
            <h3 className="text-base font-bold font-display tracking-tight">Research Analyzer</h3>
            <p className="text-[10px] font-mono text-white/40 uppercase tracking-widest">Multimodal Neural Processing</p>
          </div>
        </div>
        
        <div className="flex items-center gap-2 bg-white/5 p-1 rounded-xl border border-white/10">
          {(['activity', 'density', 'radar'] as const).map((viz) => (
            <button
              key={viz}
              onClick={() => setActiveViz(viz)}
              className={cn(
                "p-2 rounded-lg transition-all",
                activeViz === viz ? "bg-vayu-blue text-white shadow-lg shadow-vayu-blue/20" : "text-white/40 hover:text-white/60"
              )}
            >
              {viz === 'activity' && <Activity className="w-4 h-4" />}
              {viz === 'density' && <BarChart3 className="w-4 h-4" />}
              {viz === 'radar' && <Radar className="w-4 h-4" />}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8 scrollbar-hide">
        {/* Top Stats Row */}
        <div className="grid grid-cols-3 gap-4">
          <div className="col-span-1 glass-panel p-4 flex flex-col items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-vayu-blue/5 animate-pulse" />
            <div className="relative w-20 h-20">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={healthData}
                    innerRadius={25}
                    outerRadius={35}
                    startAngle={90}
                    endAngle={450}
                    dataKey="value"
                    stroke="none"
                  >
                    <Cell fill="#00D2FF" />
                    <Cell fill="rgba(255,255,255,0.05)" />
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-lg font-display font-bold text-vayu-blue">{data.healthScore}</span>
                <span className="text-[8px] font-mono text-white/40 uppercase">Health</span>
              </div>
            </div>
          </div>

          <div className="col-span-2 glass-panel p-4 flex flex-col justify-center gap-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <AlertCircle className="w-3 h-3 text-vayu-purple" />
                <span className="text-[9px] font-mono text-white/40 uppercase tracking-widest">Detected Anomalies</span>
              </div>
              <span className="text-xs font-bold text-vayu-purple">{data.anomalies.length}</span>
            </div>
            <div className="space-y-1.5">
              {data.anomalies.slice(0, 2).map((anomaly) => (
                <div key={anomaly.id} className="flex items-center justify-between text-[9px] font-mono p-1.5 rounded-lg bg-white/5 border border-white/5">
                  <span className="text-white/60">{anomaly.type}</span>
                  <span className={cn(
                    "px-1.5 rounded-full",
                    anomaly.severity === 'high' ? "bg-red-500/20 text-red-400" : 
                    anomaly.severity === 'medium' ? "bg-orange-500/20 text-orange-400" : "bg-blue-500/20 text-blue-400"
                  )}>
                    {anomaly.severity.toUpperCase()}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Visualization */}
        <div className="h-64 w-full rounded-3xl bg-black/40 border border-white/10 p-4 relative group">
          <div className="absolute top-4 left-4 z-10 flex items-center gap-3">
            <h4 className="text-[10px] font-mono uppercase tracking-widest text-vayu-blue font-bold">
              {activeViz === 'activity' && 'Neural Activity Stream'}
              {activeViz === 'density' && 'Synaptic Density Map'}
              {activeViz === 'radar' && 'Neurotransmitter Balance'}
            </h4>
            {isSimulating && (
              <div className="flex items-center gap-1.5 px-2 py-0.5 rounded-full bg-vayu-blue/20 border border-vayu-blue/30">
                <div className="w-1 h-1 rounded-full bg-vayu-blue animate-ping" />
                <span className="text-[8px] font-mono text-vayu-blue uppercase">Simulating Evolution</span>
              </div>
            )}
          </div>

          <ResponsiveContainer width="100%" height="100%">
            {activeViz === 'activity' ? (
              <AreaChart data={data.neuralActivity}>
                <defs>
                  <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#00D2FF" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#00D2FF" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #ffffff10', borderRadius: '12px', fontSize: '10px' }}
                  itemStyle={{ color: '#00D2FF' }}
                />
                <Area type="monotone" dataKey="value" stroke="#00D2FF" fillOpacity={1} fill="url(#colorValue)" strokeWidth={2} isAnimationActive={!isSimulating} />
              </AreaChart>
            ) : activeViz === 'density' ? (
              <BarChart data={data.synapticDensity}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                <XAxis dataKey="region" stroke="#ffffff20" fontSize={10} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0a0a0a', border: '1px solid #ffffff10', borderRadius: '12px', fontSize: '10px' }}
                />
                <Bar dataKey="density" fill="#9D50BB" radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : (
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data.neurotransmitters}>
                <PolarGrid stroke="#ffffff10" />
                <PolarAngleAxis dataKey="subject" stroke="#ffffff40" fontSize={8} />
                <RadarArea name="Level" dataKey="value" stroke="#00D2FF" fill="#00D2FF" fillOpacity={0.5} />
              </RadarChart>
            )}
          </ResponsiveContainer>
        </div>

        {/* Upload & Action Section */}
        <div className="grid grid-cols-2 gap-4">
          <div className="relative group">
            <input
              type="file"
              onChange={handleFileUpload}
              className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
              accept="image/*"
            />
            <div className={cn(
              "h-32 border-2 border-dashed rounded-3xl p-4 flex flex-col items-center justify-center transition-all duration-500",
              imageUrl 
                ? "border-vayu-blue/40 bg-vayu-blue/5" 
                : "border-white/10 bg-white/[0.02] group-hover:border-white/30 group-hover:bg-white/[0.05]"
            )}>
              {imageUrl ? (
                <img src={imageUrl} alt="Scan" className="h-12 w-12 rounded-lg object-cover shadow-2xl mb-2" />
              ) : (
                <Upload className="w-6 h-6 text-white/30 mb-2 group-hover:text-vayu-blue transition-colors" />
              )}
              <p className="text-[9px] font-mono uppercase tracking-widest text-white/50">{imageUrl ? 'Replace' : 'Upload'}</p>
            </div>
          </div>

          <button 
            onClick={simulateEvolution}
            disabled={isSimulating}
            className="h-32 rounded-3xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] transition-all group flex flex-col items-center justify-center gap-3"
          >
            <div className={cn(
              "w-12 h-12 rounded-2xl bg-vayu-blue/10 flex items-center justify-center group-hover:scale-110 transition-transform",
              isSimulating && "animate-pulse"
            )}>
              <TrendingUp className="w-6 h-6 text-vayu-blue" />
            </div>
            <p className="text-[9px] font-mono uppercase tracking-widest text-white/50">Neural Evolution</p>
          </button>
        </div>

        {/* Analysis Report */}
        <div className="space-y-4">
          <div className="flex items-center justify-between px-2">
            <h4 className="text-[10px] font-mono uppercase tracking-[0.2em] text-white/40">Analysis Report</h4>
            {isAnalyzing && (
              <div className="flex items-center gap-2 text-vayu-blue">
                <Zap className="w-3 h-3 animate-spin" />
                <span className="text-[9px] font-mono tracking-widest">SYNTHESIZING...</span>
              </div>
            )}
          </div>

          <div className="min-h-[120px] p-5 rounded-3xl bg-black/40 border border-white/10 relative overflow-hidden group">
            <AnimatePresence mode="wait">
              {isAnalyzing ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="space-y-4"
                >
                  <div className="h-3 bg-white/5 rounded-full animate-pulse w-3/4" />
                  <div className="h-3 bg-white/5 rounded-full animate-pulse w-full" />
                  <div className="h-3 bg-white/5 rounded-full animate-pulse w-5/6" />
                </motion.div>
              ) : (
                <motion.div
                  key="content"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-xs leading-relaxed text-white/70 font-mono"
                >
                  <div className="flex items-center gap-2 text-emerald-400 mb-3">
                    <Sparkles className="w-3 h-3" />
                    <span className="text-[9px] font-bold uppercase tracking-widest">Neural Insight Generated</span>
                  </div>
                  <p>{data.summary}</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Quick Tools */}
        <div className="grid grid-cols-2 gap-4">
          <button className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] transition-all group">
            <div className="flex items-center gap-3">
              <FileText className="w-4 h-4 text-vayu-blue" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Export</span>
            </div>
            <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
          </button>
          <button className="flex items-center justify-between p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:bg-white/[0.08] transition-all group">
            <div className="flex items-center gap-3">
              <Shield className="w-4 h-4 text-emerald-400" />
              <span className="text-[10px] font-bold uppercase tracking-widest">Secure</span>
            </div>
            <ChevronRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </GlassCard>
  );
};


