import React, { useEffect, useRef, useState } from 'react';
import { motion, useMotionValue, useTransform, useAnimation, AnimatePresence } from 'motion/react';
import { Brain, ChevronRight, Cpu, ShieldCheck, Zap } from 'lucide-react';

interface IntroPageProps {
  onEnter: () => void;
}

export const IntroPage: React.FC<IntroPageProps> = ({ onEnter }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [dragPassed, setDragPassed] = useState(false);
  const containerWidth = 320; // width of the swipe track
  const dragHandleWidth = 64; // width of the dragging button
  const maxDrag = containerWidth - dragHandleWidth - 8; // constraints buffer

  const dragX = useMotionValue(0);
  // Transform drag distance into visual progress effects
  const progressWidth = useTransform(dragX, [0, maxDrag], ['0%', '100%']);
  const opacityText = useTransform(dragX, [0, maxDrag / 2], [1, 0]);
  const handleBgColor = useTransform(
    dragX,
    [0, maxDrag],
    ['rgba(0, 210, 255, 0.2)', 'rgba(0, 210, 255, 0.8)']
  );

  // Optical illusion canvas background rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationId: number;
    let angle = 0;
    const mouse = { x: 0, y: 0 };

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    handleResize();
    window.addEventListener('resize', handleResize);

    const handleMouseMove = (e: MouseEvent) => {
      // Normalize mouse coordinates around center
      mouse.x = e.clientX - canvas.width / 2;
      mouse.y = e.clientY - canvas.height / 2;
    };
    window.addEventListener('mousemove', handleMouseMove);

    // Dynamic op art moiré pattern & hypnotic spiral (optical illusion)
    const draw = () => {
      ctx.fillStyle = 'rgba(2, 2, 2, 0.08)'; // long tail trail for fluid blur motion
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2 + mouse.x * 0.15;
      const centerY = canvas.height / 2 + mouse.y * 0.15;
      const maxRadius = Math.max(canvas.width, canvas.height) * 0.8;

      angle += 0.005;

      // Draw nested morphing concentric structures creating rotating optical depth illusion
      const rings = 45;
      for (let i = 0; i < rings; i++) {
        const radius = (i / rings) * maxRadius + (angle * 15) % (maxRadius / rings);
        const ringAlpha = Math.sin((i / rings) * Math.PI) * 0.25;

        ctx.strokeStyle = i % 2 === 0 ? `rgba(0, 210, 255, ${ringAlpha})` : `rgba(157, 80, 187, ${ringAlpha})`;
        ctx.lineWidth = 1.5 + Math.sin(angle + i * 0.1) * 1.5;

        ctx.beginPath();
        
        // Morph the path to create hypnotic swirling illusions
        const points = 36;
        for (let j = 0; j <= points; j++) {
          const theta = (j / points) * Math.PI * 2;
          // Offset creates waves and overlapping interference fringes (Moiré)
          const wave = Math.sin(theta * 6 + angle * 4) * 8 * Math.cos(angle * 2 + i * 0.05);
          const currentRadius = radius + wave;
          
          const x = centerX + Math.cos(theta + angle * (i * 0.02)) * currentRadius;
          const y = centerY + Math.sin(theta + angle * (i * 0.02)) * currentRadius;

          if (j === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }
        ctx.stroke();
      }

      // Draw secondary tunnel illusion layers for infinite tunnel effect
      ctx.strokeStyle = 'rgba(0, 210, 255, 0.02)';
      for (let k = 0; k < 6; k++) {
        ctx.beginPath();
        ctx.arc(centerX, centerY, 50 + k * 80, 0, Math.PI * 2);
        ctx.stroke();
      }

      animationId = requestAnimationFrame(draw);
    };

    draw();

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(animationId);
    };
  }, []);

  const handleDragEnd = (event: any, info: any) => {
    if (info.offset.x >= maxDrag - 10) {
      setDragPassed(true);
      // Trigger subtle enter animation sequence
      setTimeout(() => {
        onEnter();
      }, 600);
    }
  };

  return (
    <div className="h-screen w-screen bg-vayu-bg flex flex-col items-center justify-center relative overflow-hidden select-none">
      {/* Interactive Op-Art Illusion Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Atmospheric Ambient Overlays */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/80 z-10 pointer-events-none" />
      <div className="noise-overlay" />

      {/* Main Content Area */}
      <div className="relative z-20 flex flex-col items-center max-w-lg w-full px-6 text-center space-y-12">
        {/* Dynamic Glowing Logo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: 'easeOut' }}
          className="relative group"
        >
          <div className="absolute -inset-1.5 bg-gradient-to-r from-vayu-blue to-vayu-purple rounded-[2.5rem] blur-2xl opacity-40 group-hover:opacity-75 transition duration-1000 group-hover:duration-200 animate-pulse" />
          <div className="w-24 h-24 rounded-[2rem] bg-black/60 border border-white/10 flex items-center justify-center backdrop-blur-2xl">
            <Brain className="w-12 h-12 text-vayu-blue" />
          </div>
        </motion.div>

        {/* Cognitive Branding Title */}
        <div className="space-y-4">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="text-4xl sm:text-5xl font-display font-extrabold tracking-tighter uppercase"
          >
            <span className="text-white">VAYU</span>{' '}
            <span className="bg-gradient-to-r from-vayu-blue to-vayu-purple bg-clip-text text-transparent">
              AGI
            </span>
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-xs sm:text-sm font-mono text-white/50 uppercase tracking-[0.25em]"
          >
            Cognitive Core & Neuro-Intelligence Suite
          </motion.p>
        </div>

        {/* Feature Highlights Grid */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="grid grid-cols-3 gap-3 w-full bg-white/[0.02] border border-white/10 rounded-[2rem] p-4 backdrop-blur-md"
        >
          <div className="flex flex-col items-center p-3 text-center space-y-1">
            <Cpu className="w-4 h-4 text-vayu-blue" />
            <span className="text-[9px] font-mono font-bold text-white/80 uppercase">AI Synapse</span>
          </div>
          <div className="flex flex-col items-center p-3 text-center space-y-1 border-x border-white/10">
            <Zap className="w-4 h-4 text-vayu-purple" />
            <span className="text-[9px] font-mono font-bold text-white/80 uppercase">Cognitive Lab</span>
          </div>
          <div className="flex flex-col items-center p-3 text-center space-y-1">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span className="text-[9px] font-mono font-bold text-white/80 uppercase">Autonomous</span>
          </div>
        </motion.div>

        {/* SWIPE TO ENTER INTERACTIVE COMPONENT */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 1 }}
          className="w-full flex flex-col items-center space-y-3"
        >
          <div 
            style={{ width: containerWidth }}
            className="h-16 bg-white/[0.03] border border-white/10 rounded-full p-1 relative flex items-center overflow-hidden backdrop-blur-xl"
          >
            {/* Sliding fill background */}
            <motion.div 
              style={{ width: progressWidth }}
              className="absolute left-1 top-1 bottom-1 bg-gradient-to-r from-vayu-blue/30 to-vayu-blue/80 rounded-full pointer-events-none"
            />

            {/* Glowing drag track placeholder text */}
            <motion.div 
              style={{ opacity: opacityText }}
              className="absolute inset-0 flex items-center justify-center pointer-events-none"
            >
              <span className="text-[10px] font-mono font-bold text-white/40 uppercase tracking-[0.3em] pl-10 flex items-center gap-1">
                SWIPE TO ACTIVATE <ChevronRight className="w-3 h-3 animate-pulse" />
              </span>
            </motion.div>

            {/* Draggable glowing node */}
            <motion.div
              drag="x"
              dragConstraints={{ left: 0, right: maxDrag }}
              dragElastic={0.05}
              dragMomentum={false}
              style={{ x: dragX, backgroundColor: handleBgColor }}
              onDragEnd={handleDragEnd}
              animate={dragPassed ? { x: maxDrag } : {}}
              className="w-14 h-14 rounded-full flex items-center justify-center border border-vayu-blue/50 shadow-[0_0_20px_rgba(0,210,255,0.2)] cursor-grab active:cursor-grabbing z-10 transition-colors duration-200"
            >
              <motion.div
                animate={dragPassed ? { rotate: 360, scale: 0.8 } : {}}
                transition={{ duration: 0.5 }}
              >
                <Brain className="w-6 h-6 text-white" />
              </motion.div>
            </motion.div>
          </div>

          <p className="text-[9px] font-mono text-white/30 tracking-[0.2em] uppercase">
            Est. Secure Cryptographic Connection
          </p>
        </motion.div>
      </div>

      {/* Success Entrance Flash Overlay */}
      <AnimatePresence>
        {dragPassed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-white z-50 pointer-events-none flex items-center justify-center"
            style={{ mixBlendMode: 'difference' }}
            transition={{ duration: 0.6, ease: 'easeInOut' }}
          />
        )}
      </AnimatePresence>
    </div>
  );
};
