import React from 'react';
import { Skill } from '../types';

interface SidebarProps {
  skills: Skill[];
}

export const Sidebar: React.FC<SidebarProps> = ({ skills }) => {
  return (
    <aside className="w-72 bg-bg-sidebar border-r border-white/10 flex flex-col hidden lg:flex">
      <div className="p-8">
        <div className="flex items-center gap-2 mb-12">
          <div className="w-8 h-8 bg-accent-amber rounded-sm flex items-center justify-center text-black font-bold text-sm">P</div>
          <h1 className="text-xl tracking-widest uppercase font-light text-white">Pathweaver</h1>
        </div>
        
        <nav className="space-y-8">
          <div className="group cursor-pointer">
            <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-4">Navigation</p>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-accent-amber font-medium text-sm">
                <span className="w-1 h-1 bg-accent-amber rounded-full"></span> Synthesis
              </li>
              <li className="flex items-center gap-3 text-slate-500 hover:text-white transition-colors text-sm">Skills</li>
              <li className="flex items-center gap-3 text-slate-500 hover:text-white transition-colors text-sm">Market Analysis</li>
            </ul>
          </div>
          
          {skills.length > 0 && (
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-slate-500 mb-4">Inventory Profile</p>
              <div className="p-4 bg-[#161618] rounded border border-white/5">
                <p className="text-[10px] text-white uppercase tracking-wider mb-3">Key Proficiencies</p>
                <div className="flex flex-wrap gap-2">
                  {skills.slice(0, 5).map((skill) => (
                    <span key={skill.id} className="px-2 py-1 bg-white/5 text-[9px] text-slate-400 rounded border border-white/10 italic">
                      {skill.name}
                    </span>
                  ))}
                  {skills.length > 5 && <span className="text-[9px] text-slate-600">+{skills.length - 5} more</span>}
                </div>
              </div>
            </div>
          )}
        </nav>
      </div>
      
      <div className="mt-auto p-8 border-t border-white/5">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent-amber to-amber-500 opacity-80 shadow-inner"></div>
          <div>
            <p className="text-xs text-white font-medium">Path Architect</p>
            <p className="text-[10px] text-slate-500 uppercase tracking-tighter">AI Analysis Active</p>
          </div>
        </div>
      </div>
    </aside>
  );
};
