/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { TreeView } from './components/TreeView';
import { DetailsSidebar } from './components/DetailsSidebar';
import { INITIAL_DATA } from './constants';
import { Person } from './types';
import { AnimatePresence } from 'motion/react';
import { Search, Plus, Info, Share2, Menu } from 'lucide-react';

export default function App() {
  const [persons, _setPersons] = React.useState<Record<string, Person>>(INITIAL_DATA);
  const [selectedPersonId, setSelectedPersonId] = React.useState<string | null>(null);

  const selectedPerson = selectedPersonId ? persons[selectedPersonId] : undefined;

  return (
    <div className="relative h-screen w-full flex flex-col bg-heritage-dark selection:bg-heritage-gold/20 overflow-hidden">
      {/* Elegant Dark Header */}
      <header className="h-16 border-b border-white/10 flex items-center justify-between px-8 bg-heritage-surface z-20">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-heritage-gold rounded-full flex items-center justify-center text-white font-serif italic text-xl shadow-lg shadow-heritage-gold/20">UT</div>
          <div className="flex flex-col">
            <span className="text-xl font-serif tracking-tight text-white leading-none">Umarovlar va Turgunovlar</span>
            <span className="text-[9px] uppercase tracking-[0.2em] font-bold text-heritage-muted mt-1 shadow-sm">Birlashgan Shajara</span>
          </div>
        </div>
        
        <div className="hidden md:flex gap-8 text-[10px] font-bold uppercase tracking-[0.2em] text-heritage-muted">
          <span className="text-heritage-gold border-b-2 border-heritage-gold pb-5 cursor-default">Oila Daraxti</span>
        </div>

        <div className="flex items-center gap-4">
          <div className="hidden sm:flex items-center bg-white/5 border border-white/10 rounded-full px-4 py-1.5 focus-within:border-heritage-gold/50 transition-all">
            <Search size={14} className="text-heritage-muted" />
            <input 
              type="text" 
              placeholder="Shajaradan izlash..." 
              className="bg-transparent border-none outline-none px-3 text-xs w-32 font-medium text-slate-300 placeholder:text-slate-600"
            />
          </div>
          <div className="w-9 h-9 rounded-full border border-heritage-gold/30 p-0.5 group cursor-pointer">
            <div className="w-full h-full bg-slate-800 rounded-full flex items-center justify-center text-[10px] text-heritage-gold font-bold group-hover:bg-slate-700 transition-colors">A.S.</div>
          </div>
        </div>
      </header>

      {/* Main Tree Canvas */}
      <main className="flex-1 relative z-0 overflow-hidden">
        <TreeView 
          onPersonSelect={(id) => setSelectedPersonId(id)} 
          selectedId={selectedPersonId || undefined} 
        />
      </main>

      {/* Footer */}
      <footer className="h-8 bg-heritage-sidebar border-t border-white/5 px-8 flex items-center justify-between text-[10px] text-slate-600 z-20">
        <div>Oxirgi tahrir: 8 May, 2026</div>
        <div className="flex gap-6 italic tracking-wider">
          <span>Umarovlar va Turgunovlar Arxiv Fondi &copy; 2026</span>
          <span className="text-amber-900 font-bold uppercase tracking-[0.2em]">Maxfiy</span>
        </div>
      </footer>

      {/* Details Sidepanel */}
      <AnimatePresence>
        {selectedPersonId && (
          <DetailsSidebar 
            person={selectedPerson} 
            onClose={() => setSelectedPersonId(null)} 
          />
        )}
      </AnimatePresence>
    </div>
  );
}

