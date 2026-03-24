import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { GlassCard } from './GlassCard';
import { Activity } from 'lucide-react';

export const BrainVizPanel: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const width = containerRef.current.clientWidth;
    const height = containerRef.current.clientHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, width / height, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    
    renderer.setSize(width, height);
    containerRef.current.appendChild(renderer.domElement);

    // Create a neural network visualization
    const group = new THREE.Group();
    scene.add(group);

    const nodeCount = 120;
    const nodes: THREE.Vector3[] = [];
    const nodeGeometry = new THREE.SphereGeometry(0.04, 16, 16);
    const nodeMaterial = new THREE.MeshBasicMaterial({ color: 0x00d2ff });

    for (let i = 0; i < nodeCount; i++) {
      const x = (Math.random() - 0.5) * 6;
      const y = (Math.random() - 0.5) * 6;
      const z = (Math.random() - 0.5) * 6;
      const node = new THREE.Mesh(nodeGeometry, nodeMaterial);
      node.position.set(x, y, z);
      group.add(node);
      nodes.push(new THREE.Vector3(x, y, z));
    }

    // Create connections
    const lineMaterial = new THREE.LineBasicMaterial({ 
      color: 0x9d50bb, 
      transparent: true, 
      opacity: 0.15 
    });

    for (let i = 0; i < nodeCount; i++) {
      const connections = Math.floor(Math.random() * 2) + 1;
      for (let j = 0; j < connections; j++) {
        const targetIdx = Math.floor(Math.random() * nodeCount);
        const geometry = new THREE.BufferGeometry().setFromPoints([
          nodes[i],
          nodes[targetIdx]
        ]);
        const line = new THREE.Line(geometry, lineMaterial);
        group.add(line);
      }
    }

    camera.position.z = 8;

    let animationFrameId: number;
    const animate = () => {
      animationFrameId = requestAnimationFrame(animate);
      group.rotation.y += 0.0015;
      group.rotation.x += 0.0008;
      renderer.render(scene, camera);
    };

    animate();

    const handleResize = () => {
      if (!containerRef.current) return;
      const w = containerRef.current.clientWidth;
      const h = containerRef.current.clientHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      cancelAnimationFrame(animationFrameId);
      
      // Cleanup Three.js resources
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose();
          if (Array.isArray(object.material)) {
            object.material.forEach(m => m.dispose());
          } else {
            object.material.dispose();
          }
        } else if (object instanceof THREE.Line) {
          object.geometry.dispose();
          if (Array.isArray(object.material)) {
            object.material.forEach(m => m.dispose());
          } else {
            object.material.dispose();
          }
        }
      });

      renderer.dispose();
      if (containerRef.current) {
        containerRef.current.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <GlassCard className="w-full h-full relative overflow-hidden">
      <div className="absolute top-6 left-6 z-10 space-y-1">
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-vayu-blue" />
          <h3 className="text-[10px] font-mono uppercase tracking-[0.3em] text-vayu-blue/60">Neural Simulation</h3>
        </div>
        <p className="text-xl font-display font-bold tracking-tight">Active Synaptic Map</p>
      </div>
      
      <div ref={containerRef} className="w-full h-full" />
      
      <div className="absolute bottom-6 right-6 text-right z-10">
        <div className="flex items-center gap-3 justify-end px-3 py-1.5 rounded-full bg-black/40 border border-white/10 backdrop-blur-md">
          <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span className="text-[9px] font-mono text-white/50 uppercase tracking-widest">Processing Intelligence</span>
        </div>
      </div>
    </GlassCard>
  );
};
