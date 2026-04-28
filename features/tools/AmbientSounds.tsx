'use client';

import React from 'react';
import { motion } from 'motion/react';
import { CloudRain, Wind, Zap, Volume2, VolumeX } from 'lucide-react';
import { useAppStore } from '@/lib/store';

const SOUNDS = [
  { id: 'rain' as const, label: 'Jakarta Rain', icon: <CloudRain size={20} />, color: 'bg-blue-500' },
  { id: 'mountain' as const, label: 'Mountain Wind', icon: <Wind size={20} />, color: 'bg-teal-500' },
  { id: 'beats' as const, label: 'Binaural Focus', icon: <Zap size={20} />, color: 'bg-indigo-500' },
];

export default function AmbientSounds() {
  const { activeSound, setActiveSound } = useAppStore();

  return (
    <div className="p-4 bg-white/5 border border-white/10 rounded-3xl mt-4">
      <div className="flex items-center justify-between mb-4 px-2">
        <div className="flex items-center gap-2">
          <Volume2 size={14} className="text-gray-400" />
          <span className="text-[9px] font-bold text-gray-400 uppercase tracking-widest">Ambient Soundscape</span>
        </div>
        {activeSound !== 'none' && (
          <button 
            onClick={() => setActiveSound('none')}
            className="text-[9px] font-bold text-red-400 flex items-center gap-1"
          >
            <VolumeX size={10} /> STOP
          </button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-2">
        {SOUNDS.map((sound) => (
          <button
            key={sound.id}
            onClick={() => setActiveSound(activeSound === sound.id ? 'none' : sound.id)}
            className={`flex flex-col items-center gap-2 p-3 rounded-2xl border transition-all ${
              activeSound === sound.id 
                ? `${sound.color}/20 border-${sound.id === 'rain' ? 'blue' : (sound.id === 'mountain' ? 'teal' : 'indigo')}-500/50` 
                : 'bg-white/5 border-transparent hover:bg-white/10'
            }`}
          >
            <div className={`p-2 rounded-xl ${activeSound === sound.id ? `${sound.color} text-white` : 'bg-white/5 text-gray-500'}`}>
              {sound.icon}
            </div>
            <span className={`text-[8px] font-bold uppercase tracking-tighter ${activeSound === sound.id ? 'text-white' : 'text-gray-500'}`}>
              {sound.label}
            </span>
          </button>
        ))}
      </div>
      
      {activeSound !== 'none' && (
        <div className="mt-4 flex items-center gap-2 px-2">
          <div className="flex-1 h-1 bg-white/5 rounded-full overflow-hidden">
            <motion.div 
              animate={{ x: ['-100%', '100%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className={`w-1/2 h-full ${SOUNDS.find(s => s.id === activeSound)?.color}`}
            />
          </div>
          <span className="text-[7px] font-bold text-gray-500 animate-pulse">PLAYING LOOP...</span>
        </div>
      )}
    </div>
  );
}
