import React from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, TrendingUp, Clock, AlertCircle } from 'lucide-react';
import { Recommendation } from '../types';
import { cn } from '../lib/utils';

interface Props {
  recommendation: Recommendation;
  index: number;
}

export const RecommendationCard: React.FC<Props> = ({ recommendation, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="bg-bg-card border border-white/5 p-8 rounded-sm relative group hover:border-accent-amber/30 transition-colors flex flex-col h-full overflow-hidden"
      id={`recommendation-${recommendation.id}`}
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-accent-amber/5 blur-[60px] pointer-events-none group-hover:bg-accent-amber/10 transition-colors"></div>
      
      <div className="flex justify-between items-start mb-6 relative z-10">
        <div className="space-y-1">
          <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 font-bold">Entrepreneurial Path</p>
          <h3 className="text-2xl font-light serif-italic text-white group-hover:text-amber-50 group-transition-colors leading-tight">
            {recommendation.title}
          </h3>
        </div>
        <span className={cn(
          "px-2 py-0.5 rounded-none text-[9px] font-mono border",
          recommendation.difficulty === 'Low' ? "bg-green-50/5 text-green-400 border-green-400/20" :
          recommendation.difficulty === 'Medium' ? "bg-yellow-50/5 text-yellow-400 border-yellow-400/20" :
          "bg-red-50/5 text-red-400 border-red-400/20"
        )}>
          {recommendation.difficulty.toUpperCase()} MATCH
        </span>
      </div>

      <p className="text-sm text-slate-400 mb-8 flex-grow leading-relaxed font-light">
        {recommendation.description}
      </p>

      <div className="grid grid-cols-2 gap-8 mb-8 pb-8 border-b border-white/5 relative z-10">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/5 rounded-none">
            <TrendingUp className="w-3.5 h-3.5 text-accent-amber" />
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Yield</span>
            <span className="text-sm font-medium text-white">{recommendation.potentialIncome}</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="p-2 bg-white/5 rounded-none">
            <Clock className="w-3.5 h-3.5 text-accent-amber" />
          </div>
          <div className="flex flex-col">
            <span className="text-[9px] text-slate-500 uppercase tracking-widest font-bold">Horizon</span>
            <span className="text-sm font-medium text-white">{recommendation.timeToReturn}</span>
          </div>
        </div>
      </div>

      <div className="space-y-6 mt-auto">
        <div>
          <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
            <AlertCircle className="w-3 h-3 text-accent-amber/60" /> Core Skill Stack
          </h4>
          <div className="flex flex-wrap gap-2">
            {recommendation.requiredSkills.map((skill, i) => (
              <span key={i} className="text-[10px] bg-white/5 border border-white/10 text-slate-300 px-2 py-0.5 rounded-none italic">
                {skill}
              </span>
            ))}
          </div>
        </div>

        <div>
          <h4 className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
            <CheckCircle2 className="w-3 h-3 text-accent-amber/60" /> Tactical Steps
          </h4>
          <ul className="space-y-3">
            {recommendation.steps.slice(0, 3).map((step, i) => (
              <li key={i} className="text-xs text-slate-400 flex gap-3 leading-relaxed">
                <span className="text-accent-amber/40 font-mono text-[10px] mt-0.5">{String(i + 1).padStart(2, '0')}</span>
                {step}
              </li>
            ))}
          </ul>
        </div>
        
        <button className="w-full mt-4 bg-white text-black text-[10px] uppercase font-bold tracking-[0.2em] py-3 rounded-none hover:bg-accent-amber transition-colors">
          View Detailed Blueprint
        </button>
      </div>
    </motion.div>
  );
};
