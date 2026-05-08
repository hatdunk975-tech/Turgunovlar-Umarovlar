import { motion } from 'motion/react';
import { Person } from '../types';
import { cn, formatDate } from '../lib/utils';
import { Heart, User, UserRound } from 'lucide-react';

interface PersonCardProps {
  person: Person;
  onClick: (id: string) => void;
  isActive?: boolean;
}

export function PersonCard({ person, onClick, isActive }: PersonCardProps) {
  const isMale = person.gender === 'male';
  const isDeceased = !!person.deathDate;
  
  return (
    <motion.div
      layoutId={`person-${person.id}`}
      onClick={() => onClick(person.id)}
      className={cn(
        "relative flex flex-col items-center p-4 min-w-[200px] cursor-pointer rounded-xl transition-all duration-300",
        "bg-slate-900 border border-white/10 shadow-lg hover:shadow-2xl hover:border-heritage-gold/30",
        isActive && "ring-2 ring-heritage-gold bg-heritage-gold/10 border-heritage-gold shadow-2xl scale-105",
        isDeceased && "opacity-75"
      )}
    >
      <div className={cn(
        "w-16 h-16 rounded-full flex items-center justify-center mb-4 border-2 overflow-hidden transition-all duration-500",
        isDeceased && "grayscale",
        isActive 
          ? "border-heritage-gold ring-4 ring-heritage-gold/20" 
          : isMale 
            ? "border-blue-500/20 bg-slate-800 text-slate-400 group-hover:border-blue-500/60" 
            : "border-rose-500/20 bg-slate-800 text-slate-400 group-hover:border-rose-500/60"
      )}>
        {person.avatar ? (
          <img src={person.avatar} alt={person.firstName} className="w-full h-full object-cover" />
        ) : (
          isMale ? <User size={32} className={cn(isActive && "text-heritage-gold")} /> : <UserRound size={32} className={cn(isActive && "text-heritage-gold")} />
        )}
      </div>
      
      <div className="text-center">
        <h3 className={cn(
          "font-serif text-lg font-semibold leading-tight",
          isActive ? "text-white" : "text-slate-200"
        )}>
          {person.firstName} {person.lastName}
        </h3>
        <p className="text-[11px] text-heritage-muted uppercase tracking-[0.15em] font-bold mt-1.5 font-sans">
          {person.birthDate?.split('-')[0]}{isDeceased ? `—${person.deathDate?.split('-')[0]}` : ''}-yil
        </p>
      </div>

      {person.spouseId && (
        <div className="absolute -right-2 top-1/2 -translate-y-1/2 bg-slate-900 rounded-full p-1 shadow-md border border-white/10">
          <Heart size={10} className="text-rose-500 fill-rose-500" />
        </div>
      )}
    </motion.div>
  );
}
