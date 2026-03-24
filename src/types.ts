export interface Agent {
  id: string;
  name: string;
  role: string;
  description: string;
  color: string;
  systemInstruction: string;
}

export interface Message {
  id: string;
  agentId: string;
  text: string;
  timestamp: number;
  type: 'user' | 'agent' | 'system';
}

export interface Neuron {
  id: string;
  label: string;
  type: 'sensory' | 'motor' | 'interneuron';
  x?: number;
  y?: number;
  z?: number;
}

export interface Synapse {
  source: string;
  target: string;
  strength: number;
}

export interface ResearchNote {
  id: string;
  title: string;
  content: string;
  timestamp: number;
  tags: string[];
}
