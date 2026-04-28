'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle2, Circle, Coffee, Droplets, Sun, Sparkles, ArrowRight } from 'lucide-react';
import { useAppStore } from '@/lib/store';

const ROUTINE_STEPS = [
  { id: 'water', label: 'Minum Segelas Air', icon: <Droplets size={18} />, sub: 'Hidrasi tubuh setelah bangun.' },
  { id: 'stretch', label: 'Peregangan Ringan', icon: <Sun size={18} />, sub: 'Bangunkan otot-otot Anda.' },
  { id: 'meditate', label: 'Meditasi 2 Menit', icon: <Sparkles size={18} />, sub: 'Fokuskan pikiran untuk hari ini.' },
  { id: 'coffee', label: 'Sarapan / Kopi', icon: <Coffee size={18} />, sub: 'Isi energi untuk aktivitas.' },
];

export default function MorningRoutine() {
  const { routineMode, setRoutineMode } = useAppStore();
  const [completed, setCompleted] = useState<string[]>([]);
  
  if (!routineMode) return null;

  const toggleStep = (id: string) => {
    setCompleted(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const isAllDone = completed.length === ROUTINE_STEPS.length;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      className="fixed inset-0 z-[300] bg-black flex flex-col p-6 overflow-hidden"
    >
      <div className="mt-12 mb-8">
        <h2 className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.4em] mb-2">Good Morning</h2>
        <h1 className="text-3xl font-display font-medium text-white">Morning Routine</h1>
        <p className="text-gray-500 text-sm mt-2">Mari mulai hari dengan produktif.</p>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto pr-1">
        {ROUTINE_STEPS.map((step) => {
          const isDone = completed.includes(step.id);
          return (
            <motion.div 
              key={step.id}
              onClick={() => toggleStep(step.id)}
              className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
                isDone ? 'bg-blue-600/10 border-blue-500/30' : 'bg-white/5 border-white/5'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className={`p-2.5 rounded-xl ${isDone ? 'bg-blue-500 text-white' : 'bg-white/5 text-gray-400'}`}>
                  {step.icon}
                </div>
                <div className="flex flex-col">
                  <span className={`text-sm font-bold ${isDone ? 'text-white' : 'text-gray-200'}`}>{step.label}</span>
                  <span className="text-[10px] text-gray-500">{step.sub}</span>
                </div>
              </div>
              {isDone ? <CheckCircle2 size={20} className="text-blue-400" /> : <Circle size={20} className="text-white/10" />}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 mb-4">
        <button 
          onClick={() => setRoutineMode(false)}
          className={`w-full h-16 rounded-2xl flex items-center justify-center gap-3 font-bold transition-all ${
            isAllDone 
              ? 'bg-blue-600 text-white animate-pulse' 
              : 'bg-white/5 text-gray-500'
          }`}
        >
          {isAllDone ? 'SELESAIKAN ROUTINE' : 'LEWATI ROUTINE'}
          <ArrowRight size={20} />
        </button>
      </div>
    </motion.div>
  );
}
