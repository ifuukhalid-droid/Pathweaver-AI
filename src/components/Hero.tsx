import React from 'react';
import { ArrowRight } from 'lucide-react';
import { motion } from 'motion/react';

interface Props {
  onStart: () => void;
}

export const Hero: React.FC<Props> = ({ onStart }) => {
  return (
    <div className="text-center space-y-12 py-20 relative">
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="space-y-6"
      >
        <p className="text-[10px] uppercase tracking-[0.4em] text-slate-500 font-bold">The Strategic Interface</p>
        <h1 className="text-5xl md:text-7xl font-light tracking-tighter text-white mx-auto max-w-4xl leading-tight">
          Synthesizing your <span className="serif-italic text-accent-amber">ideal trajectory.</span>
        </h1>
        <p className="text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed font-light">
          An advanced analysis platform that cross-references your current proficiency 
          with market scarcity to uncover high-yield business ventures.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <button
          onClick={onStart}
          className="group relative inline-flex items-center gap-4 bg-white text-black px-12 py-5 rounded-none font-bold text-xs uppercase tracking-[0.2em] hover:bg-accent-amber transition-all shadow-2xl"
        >
          Begin Discovery <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </motion.div>
      
      <div className="pt-24 grid grid-cols-2 md:grid-cols-3 gap-12 max-w-4xl mx-auto border-t border-white/5">
        <div className="text-left space-y-2">
          <span className="text-xs font-mono text-accent-amber opacity-60">01</span>
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em]">Skill Inventory</p>
          <p className="text-[11px] text-slate-400 leading-relaxed italic">Catalog your technical and creative proficiencies.</p>
        </div>
        <div className="text-left space-y-2">
          <span className="text-xs font-mono text-accent-amber opacity-60">02</span>
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em]">Market Cross-Ref</p>
          <p className="text-[11px] text-slate-400 leading-relaxed italic">Gemini filters paths by scarcity and accessibility.</p>
        </div>
        <div className="hidden md:block text-left space-y-2">
          <span className="text-xs font-mono text-accent-amber opacity-60">03</span>
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-[0.2em]">Tactical Blueprint</p>
          <p className="text-[11px] text-slate-400 leading-relaxed italic">Receive 21-day execution steps for each path.</p>
        </div>
      </div>
    </div>
  );
};
