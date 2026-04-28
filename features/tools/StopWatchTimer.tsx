'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, Timer as TimerIcon, StopCircle } from 'lucide-react';

const PRESETS = [
  { label: 'Power Nap', mins: 20 },
  { label: 'Deep Work', mins: 50 },
  { label: 'Quick Break', mins: 10 },
];

export default function StopWatchTimer() {
  const [mode, setMode] = useState<'timer' | 'stopwatch'>('timer');
  const [timeLeft, setTimeLeft] = useState(0); // in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [initialTime, setInitialTime] = useState(0);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (isRunning) {
      timerRef.current = setInterval(() => {
        setTimeLeft((prev) => {
          if (mode === 'timer') {
            if (prev <= 1) {
              setIsRunning(false);
              return 0;
            }
            return prev - 1;
          } else {
            return prev + 1;
          }
        });
      }, 1000);
    }

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isRunning, mode]);

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h > 0 ? h + ':' : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const startPreset = (mins: number) => {
    const secs = mins * 60;
    setInitialTime(secs);
    setTimeLeft(secs);
    setMode('timer');
    setIsRunning(true);
  };

  const reset = () => {
    setIsRunning(false);
    setTimeLeft(mode === 'timer' ? initialTime : 0);
  };

  const progress = mode === 'timer' && initialTime > 0 ? (timeLeft / initialTime) * 100 : 0;

  return (
    <div className="flex flex-col items-center p-6 h-full">
      <div className="flex bg-white/5 p-1 rounded-2xl mb-12 border border-white/10">
        <button 
          onClick={() => { setMode('timer'); reset(); }}
          className={`px-6 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${mode === 'timer' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-500'}`}
        >
          Timer
        </button>
        <button 
          onClick={() => { setMode('stopwatch'); reset(); }}
          className={`px-6 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest transition-all ${mode === 'stopwatch' ? 'bg-blue-600 text-white shadow-lg' : 'text-gray-500'}`}
        >
          Stopwatch
        </button>
      </div>

      {/* Main Display - High Tech Circular */}
      <div className="relative w-64 h-64 flex items-center justify-center mb-12">
        {/* Outer Glow */}
        <div className="absolute inset-0 bg-blue-500/5 blur-[60px] rounded-full" />
        
        {/* Progress Circle (SVG) */}
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 100 100">
          <circle 
            cx="50" cy="50" r="48" 
            className="stroke-white/5 fill-none" 
            strokeWidth="2" 
          />
          {mode === 'timer' && (
            <motion.circle 
              cx="50" cy="50" r="48" 
              className="stroke-blue-500 fill-none" 
              strokeWidth="2"
              strokeDasharray="301.4"
              animate={{ strokeDashoffset: 301.4 - (301.4 * (progress / 100)) }}
              transition={{ ease: "linear" }}
              strokeLinecap="round"
            />
          )}
        </svg>

        <div className="relative z-10 flex flex-col items-center">
          <h2 className="text-6xl font-display font-medium text-white tabular-nums tracking-tighter">
            {formatTime(timeLeft)}
          </h2>
          <span className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.4em] mt-2">
            {isRunning ? (mode === 'timer' ? 'Focusing' : 'Tracking') : 'Ready'}
          </span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-6 mb-12">
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={reset}
          className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400"
        >
          <RotateCcw size={20} />
        </motion.button>
        
        <motion.button 
          whileTap={{ scale: 0.9 }}
          onClick={() => setIsRunning(!isRunning)}
          className={`w-20 h-20 rounded-full flex items-center justify-center shadow-2xl transition-all ${isRunning ? 'bg-white/10 text-white' : 'bg-blue-600 text-white shadow-blue-500/20'}`}
        >
          {isRunning ? <Pause size={32} fill="currentColor" /> : <Play size={32} fill="currentColor" className="ml-1" />}
        </motion.button>

        <motion.button 
          whileTap={{ scale: 0.9 }}
          className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center text-gray-400"
        >
          <TimerIcon size={20} />
        </motion.button>
      </div>

      {/* Presets */}
      {mode === 'timer' && (
        <div className="grid grid-cols-3 gap-3 w-full">
          {PRESETS.map((preset) => (
            <button 
              key={preset.label}
              onClick={() => startPreset(preset.mins)}
              className="flex flex-col items-center p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group"
            >
              <span className="text-xs font-bold text-white mb-1">{preset.mins}m</span>
              <span className="text-[7px] font-bold text-gray-500 uppercase tracking-widest">{preset.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
