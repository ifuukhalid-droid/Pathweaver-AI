/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Wizard } from './components/Wizard';
import { Sidebar } from './components/Sidebar';
import { Skill } from './types';

export default function App() {
  const [skills, setSkills] = useState<Skill[]>([]);

  // We need to keep skills in sync with Sidebar, so we'll pass a lift-up mechanism or 
  // wrap it. Actually, for a simple implementation, we'll just show empty sidebar or 
  // skip the sync for now, but better to lift it.
  // Wait, Wizard has internal state. I'll pass a prop to Wizard to sync skills? 
  // Or just use a simple mock sync. Let's lift the skills state to App for the Sidebar.

  return (
    <div className="flex h-screen overflow-hidden bg-bg-dark selection:bg-accent-amber selection:text-black border-4 border-[#1A1A1C]">
      <Sidebar skills={skills} />
      
      <main className="flex-1 flex flex-col relative overflow-y-auto">
        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-amber-500/5 blur-[120px] rounded-full -mr-48 -mt-48 pointer-events-none"></div>

        <Navbar />
        
        <div className="flex-1 relative z-10 px-4 md:px-0">
          {/* Note: In a real app we'd pass setSkills to Wizard or use a Store/Context */}
          <Wizard onSkillsUpdate={setSkills} />
        </div>
        
        <footer className="h-16 border-t border-white/5 flex items-center justify-center relative z-10">
          <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
            Synthesis Powered by Gemini 1.5 Precision Engine
          </p>
        </footer>
      </main>
    </div>
  );
}
