import React, { useState } from 'react';
import { Plus, X, Brain, Heart, Target, Send, ChevronRight, ChevronLeft, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Skill, Interest, UserProfile, Recommendation } from '../types';
import { getRecommendations } from '../services/geminiService';
import { RecommendationCard } from './RecommendationCard';
import { Hero } from './Hero';
import { cn } from '../lib/utils';

interface WizardProps {
  onSkillsUpdate?: (skills: Skill[]) => void;
}

export const Wizard: React.FC<WizardProps> = ({ onSkillsUpdate }) => {
  const [step, setStep] = useState(0); // 0 is Hero
  const [skills, setSkills] = useState<Skill[]>([]);
  const [interests, setInterests] = useState<Interest[]>([]);
  const [context, setContext] = useState({ availability: '', goal: '' });
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

  const [currentSkill, setCurrentSkill] = useState('');
  const [currentSkillLevel, setCurrentSkillLevel] = useState<'beginner' | 'intermediate' | 'expert'>('beginner');
  const [currentInterest, setCurrentInterest] = useState('');

  const addSkill = () => {
    if (currentSkill.trim()) {
      const newSkill: Skill = { id: Date.now().toString(), name: currentSkill.trim(), level: currentSkillLevel };
      const updatedSkills = [...skills, newSkill];
      setSkills(updatedSkills);
      onSkillsUpdate?.(updatedSkills);
      setCurrentSkill('');
    }
  };

  const removeSkill = (id: string) => {
    const updatedSkills = skills.filter(s => s.id !== id);
    setSkills(updatedSkills);
    onSkillsUpdate?.(updatedSkills);
  };

  const addInterest = () => {
    if (currentInterest.trim()) {
      setInterests([...interests, { id: Date.now().toString(), name: currentInterest.trim() }]);
      setCurrentInterest('');
    }
  };

  const removeInterest = (id: string) => {
    setInterests(interests.filter(i => i.id !== id));
  };

  const handleSubmit = async () => {
    setLoading(true);
    const profile: UserProfile = {
      skills,
      interests,
      availability: context.availability,
      goal: context.goal
    };
    const results = await getRecommendations(profile);
    setRecommendations(results);
    setLoading(false);
    setStep(4);
  };

  return (
    <div className="max-w-6xl mx-auto py-12 px-6">
      <AnimatePresence mode="wait">
        {step === 0 && (
          <Hero key="hero" onStart={() => setStep(1)} />
        )}
        
        {step === 1 && (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded-none border border-white/10">
                  <Brain className="w-5 h-5 text-accent-amber" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-slate-500">Inventory Phase 01</span>
              </div>
              <h2 className="text-4xl font-light text-white leading-tight">Define your <span className="serif-italic text-accent-amber">current proficiency.</span></h2>
              <p className="text-slate-400 text-sm max-w-xl font-light">List your technical skills, professional tools, and specialized abilities.</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 p-8 bg-bg-card border border-white/5 rounded-sm">
              <input
                type="text"
                placeholder="e.g. Python Architecture, Brand Strategy..."
                value={currentSkill}
                onChange={(e) => setCurrentSkill(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addSkill()}
                className="flex-grow bg-white/5 border border-white/10 rounded-none px-5 py-4 focus:outline-none focus:border-accent-amber transition-all text-white placeholder:text-slate-600 text-sm italic"
                id="skill-input"
              />
              <select
                value={currentSkillLevel}
                onChange={(e) => setCurrentSkillLevel(e.target.value as any)}
                className="bg-white/5 border border-white/10 rounded-none px-5 py-4 focus:outline-none focus:border-accent-amber transition-all font-mono text-[10px] text-accent-amber uppercase tracking-widest cursor-pointer"
              >
                <option value="beginner" className="bg-bg-dark">Beginner</option>
                <option value="intermediate" className="bg-bg-dark">Intermediate</option>
                <option value="expert" className="bg-bg-dark">Expert</option>
              </select>
              <button
                onClick={addSkill}
                className="bg-white text-black rounded-none px-8 py-4 font-bold text-[10px] uppercase tracking-widest hover:bg-accent-amber transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" /> Add Logic
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              <AnimatePresence>
                {skills.map((skill) => (
                  <motion.span
                    key={skill.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="inline-flex items-center gap-3 bg-white/5 border border-white/10 text-slate-300 px-5 py-2.5 rounded-none text-xs"
                  >
                    <span className="italic">{skill.name}</span>
                    <span className="text-[9px] font-mono text-accent-amber/60 uppercase tracking-tighter border-l border-white/10 pl-3">{skill.level}</span>
                    <button onClick={() => removeSkill(skill.id)} className="hover:text-red-400 transition-colors ml-2">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>

            <div className="pt-12 flex justify-end">
              <button
                disabled={skills.length === 0}
                onClick={() => setStep(2)}
                className="group inline-flex items-center gap-4 bg-white text-black px-12 py-5 rounded-none font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-accent-amber disabled:opacity-20 disabled:cursor-not-allowed transition-all shadow-2xl"
              >
                Next Phase <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded-none border border-white/10">
                  <Heart className="w-5 h-5 text-accent-amber" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-slate-500">Interest Phase 02</span>
              </div>
              <h2 className="text-4xl font-light text-white leading-tight">Synthesize your <span className="serif-italic text-accent-amber">passions.</span></h2>
              <p className="text-slate-400 text-sm max-w-xl font-light">Identifying intersections where skill meets interest reduces burnout friction.</p>
            </div>

            <div className="flex gap-4 p-8 bg-bg-card border border-white/5 rounded-sm">
              <input
                type="text"
                placeholder="e.g. Sustainable Materials, Neurotech..."
                value={currentInterest}
                onChange={(e) => setCurrentInterest(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && addInterest()}
                className="flex-grow bg-white/5 border border-white/10 rounded-none px-5 py-4 focus:outline-none focus:border-accent-amber transition-all text-white placeholder:text-slate-600 text-sm italic"
                id="interest-input"
              />
              <button
                onClick={addInterest}
                className="bg-white text-black rounded-none px-8 py-4 font-bold text-[10px] uppercase tracking-widest hover:bg-accent-amber transition-colors flex items-center justify-center gap-2"
              >
                <Plus className="w-4 h-4" /> Add Passion
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              <AnimatePresence>
                {interests.map((interest) => (
                  <motion.span
                    key={interest.id}
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="inline-flex items-center gap-3 bg-white/5 border border-white/10 text-slate-300 px-5 py-2.5 rounded-none text-xs italic"
                  >
                    {interest.name}
                    <button onClick={() => removeInterest(interest.id)} className="hover:text-red-400 transition-colors ml-2 border-l border-white/10 pl-3">
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </motion.span>
                ))}
              </AnimatePresence>
            </div>

            <div className="pt-12 flex justify-between items-center">
              <button
                onClick={() => setStep(1)}
                className="text-[10px] uppercase font-bold tracking-[0.2em] text-slate-500 hover:text-white transition-colors"
              >
                Return to 01
              </button>
              <button
                disabled={interests.length === 0}
                onClick={() => setStep(3)}
                className="group inline-flex items-center gap-4 bg-white text-black px-12 py-5 rounded-none font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-accent-amber disabled:opacity-20 disabled:cursor-not-allowed transition-all shadow-2xl"
              >
                Next Phase <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </motion.div>
        )}

        {step === 3 && (
          <motion.div
            key="step3"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-12"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-white/5 rounded-none border border-white/10">
                  <Send className="w-5 h-5 text-accent-amber" />
                </div>
                <span className="text-[10px] uppercase font-bold tracking-[0.4em] text-slate-500">Deployment Phase 03</span>
              </div>
              <h2 className="text-4xl font-light text-white leading-tight">Calibrate your <span className="serif-italic text-accent-amber">constraints.</span></h2>
              <p className="text-slate-400 text-sm max-w-xl font-light">Set the operational boundaries for your next venture.</p>
            </div>

            <div className="grid gap-12 p-8 bg-bg-card border border-white/5 rounded-sm">
              <div className="space-y-4">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Operational Availability</label>
                <input
                  type="text"
                  placeholder="e.g. 15 hours / week, Strategic capacity..."
                  value={context.availability}
                  onChange={(e) => setContext({ ...context, availability: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-none px-5 py-4 focus:outline-none focus:border-accent-amber transition-all text-white placeholder:text-slate-600 text-sm italic"
                />
              </div>
              <div className="space-y-4">
                <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">Strategic Goal</label>
                <textarea
                  placeholder="e.g. Build a self-sustaining service agency..."
                  value={context.goal}
                  onChange={(e) => setContext({ ...context, goal: e.target.value })}
                  className="w-full bg-white/5 border border-white/10 rounded-none px-5 py-4 focus:outline-none focus:border-accent-amber transition-all min-h-[160px] text-white placeholder:text-slate-600 text-sm italic resize-none"
                />
              </div>
            </div>

            <div className="pt-12 flex justify-between items-center">
              <button
                onClick={() => setStep(2)}
                className="text-[10px] uppercase font-bold tracking-[0.2em] text-slate-500 hover:text-white transition-colors"
              >
                Return to 02
              </button>
              <button
                disabled={!context.availability || !context.goal || loading}
                onClick={handleSubmit}
                className="group inline-flex items-center gap-4 bg-white text-black px-12 py-5 rounded-none font-bold text-[10px] uppercase tracking-[0.2em] hover:bg-accent-amber disabled:opacity-20 disabled:cursor-not-allowed transition-all shadow-2xl"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" /> Synthesizing...
                  </>
                ) : (
                  <>
                    Initialize Analysis <Send className="w-3.5 h-3.5" />
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}

        {step === 4 && (
          <motion.div
            key="step4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-16 pb-20"
          >
            <div className="space-y-6">
              <div className="inline-flex items-center justify-center py-2 px-4 bg-white/5 border border-white/5 rounded-none text-accent-amber text-[10px] uppercase font-bold tracking-[0.4em] mb-4">
                <Target className="w-4 h-4 mr-3 opacity-60" /> Foundational Match Found
              </div>
              <h2 className="text-5xl font-light text-white leading-tight">Recommended <span className="serif-italic text-accent-amber">Trajectories.</span></h2>
              <p className="text-slate-400 text-lg max-w-2xl leading-relaxed font-light">
                Based on your current proficiency map, we've identified {recommendations.length} high-yield paths 
                with low acquisition friction and strong scalability potential.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
              {recommendations.map((rec, i) => (
                <RecommendationCard key={rec.id} recommendation={rec} index={i} />
              ))}
            </div>

            <div className="flex justify-center pt-16 border-t border-white/5">
              <button
                onClick={() => {
                  setStep(1);
                  setRecommendations([]);
                }}
                className="text-[10px] uppercase font-bold tracking-[0.3em] text-slate-500 hover:text-white transition-colors border-b border-white/10 hover:border-accent-amber pb-1"
              >
                Recalibrate Model / Return to Inventory
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
