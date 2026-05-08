import React from 'react';
import { motion } from 'motion/react';
import { TransformWrapper, TransformComponent } from 'react-zoom-pan-pinch';
import { Person } from '../types';
import { PersonCard } from './PersonCard';
import { INITIAL_DATA } from '../constants';

interface TreeViewProps {
  onPersonSelect: (id: string) => void;
  selectedId?: string;
}

export function TreeView({ onPersonSelect, selectedId }: TreeViewProps) {
  const [persons, setPersons] = React.useState<Record<string, Person>>(INITIAL_DATA);

  // Simple recursive layout for tree-like structure
  // In a real app, this would be much more complex (e.g. DAG)
  const renderTree = (personId: string, level: number = 0): React.ReactNode => {
    const person = persons[personId];
    if (!person) return null;

    const spouse = person.spouseId ? persons[person.spouseId] : null;

    return (
      <div 
        key={personId} 
        className="flex flex-col items-center"
      >
        {/* Person and Spouse pair */}
        <div className="flex items-center gap-6 relative">
          <PersonCard 
            person={person} 
            onClick={onPersonSelect} 
            isActive={selectedId === personId}
          />
          {spouse && (
            <>
              <div className="text-rose-500 font-serif italic text-2xl">❤️</div>
              <PersonCard 
                person={spouse} 
                onClick={onPersonSelect} 
                isActive={selectedId === spouse.id}
              />
            </>
          )}
        </div>
        
        {person.childrenIds.length > 0 && (
          <div className="mt-16 relative flex flex-col items-center w-full">
            {/* Vertical connector from parent pair */}
            <div className="absolute top-[-64px] w-[2px] h-16 bg-gradient-to-b from-heritage-gold/60 to-white/10" />
            
            <div className="flex gap-16 px-4 relative pt-12">
              {/* Horizontal bar across children */}
              {person.childrenIds.length > 1 && (
                <div className="absolute top-0 left-[calc(50%/n)] right-[calc(50%/n)] h-[1px] bg-white/10" 
                  style={{ 
                    left: `calc(${100 / (person.childrenIds.length * 2)}%)`, 
                    right: `calc(${100 / (person.childrenIds.length * 2)}%)` 
                  }} 
                />
              )}
              
              {person.childrenIds.map((childId) => (
                <div key={childId} className="relative">
                  {/* Vertical connector to child */}
                  <div className="absolute top-[-48px] left-1/2 -translate-x-1/2 w-[1px] h-12 bg-white/10" />
                  {renderTree(childId, level + 1)}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className="w-full h-full bg-heritage-deeper bg-dots">
      <TransformWrapper
        initialScale={0.8}
        minScale={0.4}
        maxScale={1.2}
        centerOnInit
        limitToWrapper={false}
        disabled={false}
      >
        <TransformComponent wrapperClass="!w-full !h-full" contentClass="p-64 flex justify-center items-start min-w-full min-h-full">
          {renderTree('m0')}
        </TransformComponent>
      </TransformWrapper>
    </div>
  );
}
