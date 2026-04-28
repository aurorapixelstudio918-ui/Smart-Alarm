'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Moon, Music, Sparkles, CheckCircle2, Circle, ArrowRight, X } from 'lucide-react';
import { useAppStore } from '@/lib/store';

const WIND_DOWN_STEPS = [
  { id: 'screen', label: 'Matikan Layar', sub: 'Batasi blue light 30 menit sebelum tidur.' },
  { id: 'hygiene', label: 'Ritual Kebersihan', sub: 'Sikat gigi dan cuci muka.' },
  { id: 'journal', label: 'Journaling Singkat', sub: 'Tuliskan 3 hal yang Bapak syukuri hari ini.' },
  { id: 'ambient', label: 'Aktifkan Ambient Rain', sub: 'Membantu otak masuk ke fase delta.' },
];

export default function WindDown() {
  const { windDownMode, setWindDownMode, setActiveSound } = useAppStore();
  const [completed, setCompleted] = useState<string[]>([]);
  
  if (!windDownMode) return null;

  const toggleStep = (id: string) => {
    if (id === 'ambient') {
      setActiveSound('rain');
    }
    setCompleted(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const isAllDone = completed.length === WIND_DOWN_STEPS.length;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 100 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 100 }}
      className="fixed inset-0 z-[400] bg-[#02040a] flex flex-col p-6 overflow-hidden"
    >
      <div className="absolute top-0 right-0 p-6">
        <button onClick={() => setWindDownMode(false)} className="p-2 text-gray-600">
          <X size={24} />
        </button>
      </div>

      <div className="mt-12 mb-8 text-center flex flex-col items-center">
        <div className="w-16 h-16 bg-blue-900/20 rounded-2xl flex items-center justify-center border border-blue-500/30 mb-6">
          <Moon size={32} className="text-blue-400" />
        </div>
        <h2 className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.4em] mb-2">Evening Ritual</h2>
        <h1 className="text-3xl font-display font-medium text-white">Wind Down</h1>
        <p className="text-gray-500 text-sm mt-2 max-w-[240px]">Waktunya menenangkan diri sebelum istirahat.</p>
      </div>

      <div className="flex-1 space-y-3 overflow-y-auto pr-1 py-4">
        {WIND_DOWN_STEPS.map((step) => {
          const isDone = completed.includes(step.id);
          return (
            <motion.div 
              key={step.id}
              onClick={() => toggleStep(step.id)}
              className={`p-5 rounded-[2rem] border transition-all cursor-pointer flex items-center justify-between ${
                isDone ? 'bg-blue-600/10 border-blue-500/30 shadow-[0_0_20px_rgba(37,99,235,0.1)]' : 'bg-white/5 border-white/5'
              }`}
            >
              <div className="flex items-center gap-4">
                <div className="flex flex-col">
                  <span className={`text-md font-bold ${isDone ? 'text-white' : 'text-gray-300'}`}>{step.label}</span>
                  <span className="text-[10px] text-gray-500 mt-0.5">{step.sub}</span>
                </div>
              </div>
              {isDone ? <CheckCircle2 size={24} className="text-blue-400" /> : <Circle size={24} className="text-white/10" />}
            </motion.div>
          );
        })}
      </div>

      <div className="mt-8 mb-4">
        <button 
          onClick={() => setWindDownMode(false)}
          className={`w-full h-16 rounded-2xl flex items-center justify-center gap-3 font-bold transition-all ${
            isAllDone 
              ? 'bg-blue-600 text-white shadow-xl shadow-blue-600/20' 
              : 'bg-white/5 text-gray-500'
          }`}
        >
          {isAllDone ? 'MATIKAN LAMPU' : 'LEWATI RITUAL'}
          <ArrowRight size={20} />
        </button>
      </div>

      <div className="flex items-center justify-center gap-2 mb-4">
        <Sparkles size={12} className="text-blue-500/60" />
        <span className="text-[9px] font-bold text-gray-600 uppercase tracking-widest">Optimized for Rest</span>
      </div>
    </motion.div>
  );
}
