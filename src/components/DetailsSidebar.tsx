import { motion, AnimatePresence } from 'motion/react';
import { Person } from '../types';
import { X, Calendar, User, Heart, BookOpen, Quote } from 'lucide-react';
import { formatDate } from '../lib/utils';

interface DetailsSidebarProps {
  person?: Person;
  onClose: () => void;
}

export function DetailsSidebar({ person, onClose }: DetailsSidebarProps) {
  if (!person) return null;

  return (
    <motion.div
      initial={{ x: '100%' }}
      animate={{ x: 0 }}
      exit={{ x: '100%' }}
      transition={{ type: 'spring', damping: 25, stiffness: 200 }}
      className="fixed right-0 top-0 h-full w-full md:w-[400px] bg-heritage-sidebar shadow-2xl z-50 border-l border-white/10 overflow-y-auto"
    >
      <div className="sticky top-0 bg-heritage-sidebar/80 backdrop-blur-md z-10 px-6 py-4 flex items-center justify-between border-b border-white/5">
        <h2 className="font-serif text-2xl font-bold text-white tracking-tight">Tafsilotlar</h2>
        <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full transition-colors text-heritage-muted hover:text-white">
          <X size={20} />
        </button>
      </div>

      <div className="p-8">
        <div className="flex flex-col items-center mb-10">
          <div className="w-32 h-32 rounded-full border-2 border-heritage-gold/30 p-1 mb-6 flex items-center justify-center overflow-hidden bg-slate-900">
             {person.avatar ? (
              <img src={person.avatar} alt={person.firstName} className="w-full h-full object-cover rounded-full" />
            ) : (
              <div className="w-full h-full rounded-full bg-slate-800 flex items-center justify-center">
                <User size={64} className="text-slate-600" />
              </div>
            )}
          </div>
          <h1 className="font-serif text-3xl font-bold text-center text-white leading-tight">
            {person.firstName} {person.lastName}
          </h1>
          <div className="mt-3 inline-flex items-center gap-1.5 px-3 py-1 bg-heritage-gold/10 rounded border border-heritage-gold/20 text-[10px] font-bold text-heritage-gold uppercase tracking-widest">
            <Heart size={10} fill="currentColor" /> {person.gender === 'male' ? "Ota" : "Ona"} o'rni
          </div>
        </div>

        <div className="space-y-8">
          <section>
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-heritage-muted mb-4 flex items-center gap-2">
              <Calendar size={14} className="text-heritage-gold" /> Tarixiy Ma'lumot
            </h3>
            <div className="grid grid-cols-1 gap-3">
              <div className="bg-slate-900 px-5 py-4 rounded-lg border border-white/5 flex justify-between items-center group hover:border-heritage-gold/30 transition-colors">
                <span className="text-[10px] text-heritage-muted uppercase font-bold tracking-wider">Tug'ilgan</span>
                <span className="text-sm font-medium text-slate-200">{formatDate(person.birthDate) || 'Noma\'lum'}</span>
              </div>
              <div className="bg-slate-900 px-5 py-4 rounded-lg border border-white/5 flex justify-between items-center group hover:border-heritage-gold/30 transition-colors">
                <span className="text-[10px] text-heritage-muted uppercase font-bold tracking-wider">Vafot etgan</span>
                <span className="text-sm font-medium text-slate-200">{formatDate(person.deathDate) || "Hayot"}</span>
              </div>
            </div>
          </section>

          <section>
            <h3 className="text-[10px] uppercase tracking-[0.2em] font-bold text-heritage-muted mb-4 flex items-center gap-2">
              <Quote size={14} className="text-heritage-gold" /> Biografiya
            </h3>
            <div className="bg-slate-900 p-6 rounded-xl border border-white/5 relative italic text-slate-400 leading-relaxed font-serif text-lg">
              <div className="absolute top-2 left-2 text-heritage-gold/20 opacity-50">
                <Quote size={24} fill="currentColor" />
              </div>
              <p className="relative z-10 pt-4">
                {person.bio || "Ushbu oila a'zosi haqida xotiralar hali kiritilmagan."}
              </p>
            </div>
          </section>

          <section className="pt-4">
             <button className="w-full py-4 bg-heritage-gold text-white rounded font-bold text-sm tracking-widest uppercase shadow-lg shadow-heritage-gold/10 hover:bg-heritage-gold/90 transition-all flex items-center justify-center gap-2 group">
               Barcha Tafsilotlar <X size={16} className="rotate-45 group-hover:translate-x-1 transition-transform" />
             </button>
          </section>
        </div>
      </div>
    </motion.div>
  );
}
