import React from 'react';

export const Navbar: React.FC = () => {
  return (
    <header className="h-20 border-b border-white/5 flex items-center justify-between px-10 relative z-10 bg-bg-dark/50 backdrop-blur-sm">
      <div>
        <p className="text-2xl serif-italic text-white">Synthesis Dashboard</p>
      </div>
      <div className="flex gap-6 text-[11px] uppercase tracking-[0.3em] font-medium">
        <span className="text-accent-amber">Realistic Paths</span>
        <span className="text-slate-500">Aspirational</span>
      </div>
    </header>
  );
};
