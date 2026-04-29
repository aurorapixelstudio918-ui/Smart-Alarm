'use client';

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Play, Pause, RotateCcw, Timer as TimerIcon, StopCircle, Edit2 } from 'lucide-react';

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
  
  const [showAdjust, setShowAdjust] = useState(false);
  const [tempMins, setTempMins] = useState(0);
  const [tempSecs, setTempSecs] = useState(0);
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

  const adjustTime = () => {
    const totalSecs = (tempMins * 60) + tempSecs;
    setTimeLeft(totalSecs);
    setInitialTime(totalSecs);
    setShowAdjust(false);
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h > 0 ? h + ':' : ''}${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const applyPreset = (mins: number) => {
    const secs = mins * 60;
    setInitialTime(secs);
    setTimeLeft(secs);
    setMode('timer');
    setIsRunning(true); // Klik preset langsung jalan otomatis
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
          <div className="flex items-center gap-4">
            {!isRunning && mode === 'timer' && (
              <div className="flex flex-col gap-1 mr-2">
                <button 
                  onClick={() => {
                    const newTime = timeLeft + 300;
                    setTimeLeft(newTime);
                    setInitialTime(newTime);
                  }}
                  className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[9px] font-bold text-gray-400 hover:bg-white/10"
                >
                  +5m
                </button>
                <button 
                  onClick={() => setTimeLeft(Math.max(0, timeLeft - 60))}
                  className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-white/10 transition-all"
                >
                  -
                </button>
              </div>
            )}
            <div 
              className={`cursor-pointer group relative flex flex-col items-center ${!isRunning && mode === 'timer' ? 'hover:text-blue-400 transition-colors' : ''}`}
              onClick={() => {
                if (!isRunning && mode === 'timer') {
                  setTempMins(Math.floor(timeLeft / 60));
                  setTempSecs(timeLeft % 60);
                  setShowAdjust(true);
                }
              }}
            >
              <div className="flex items-center gap-2">
                <h2 className="text-6xl font-display font-medium text-white tabular-nums tracking-tighter">
                  {formatTime(timeLeft)}
                </h2>
                {!isRunning && mode === 'timer' && (
                  <Edit2 size={16} className="text-blue-400 opacity-50 group-hover:opacity-100 transition-opacity" />
                )}
              </div>
              {!isRunning && mode === 'timer' && (
                <div className="mt-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  <span className="text-[7px] text-blue-400 font-bold uppercase tracking-widest">Klik untuk atur manual</span>
                </div>
              )}
            </div>
            {!isRunning && mode === 'timer' && (
              <div className="flex flex-col gap-1 ml-2">
                <button 
                  onClick={() => {
                    const newTime = timeLeft + 60;
                    setTimeLeft(newTime);
                    setInitialTime(newTime);
                  }}
                  className="w-8 h-8 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-400 hover:bg-white/10 transition-all"
                >
                  +
                </button>
                <button 
                  onClick={() => {
                    const newTime = timeLeft + 300;
                    setTimeLeft(newTime);
                    setInitialTime(newTime);
                  }}
                  className="px-2 py-1 rounded-md bg-white/5 border border-white/10 text-[9px] font-bold text-gray-400 hover:bg-white/10"
                >
                  +5m
                </button>
              </div>
            )}
          </div>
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
              onClick={() => applyPreset(preset.mins)}
              className="flex flex-col items-center p-4 bg-white/5 border border-white/10 rounded-2xl hover:bg-white/10 transition-all group"
            >
              <span className="text-xs font-bold text-white mb-1">{preset.mins}m</span>
              <span className="text-[7px] font-bold text-gray-500 uppercase tracking-widest">{preset.label}</span>
            </button>
          ))}
        </div>
      )}

      {/* Adjust Overlay */}
      <AnimatePresence>
        {showAdjust && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] bg-black/80 backdrop-blur-md flex items-center justify-center p-6"
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              className="bg-gray-900 border border-white/10 p-8 rounded-[40px] w-full max-w-xs"
            >
              <h3 className="text-lg font-display font-medium text-white mb-6 text-center">Set Timer</h3>
              
              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="flex flex-col items-center gap-2">
                  <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Mins</span>
                  <input 
                    type="number" 
                    value={tempMins}
                    onChange={(e) => setTempMins(parseInt(e.target.value) || 0)}
                    className="w-20 bg-white/5 border border-white/10 rounded-2xl p-4 text-2xl font-bold text-white text-center focus:outline-none focus:border-blue-500"
                  />
                </div>
                <span className="text-2xl font-bold text-gray-700 mt-6">:</span>
                <div className="flex flex-col items-center gap-2">
                  <span className="text-[9px] font-bold text-gray-500 uppercase tracking-widest">Secs</span>
                  <input 
                    type="number" 
                    value={tempSecs}
                    onChange={(e) => setTempSecs(parseInt(e.target.value) || 0)}
                    className="w-20 bg-white/5 border border-white/10 rounded-2xl p-4 text-2xl font-bold text-white text-center focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setShowAdjust(false)}
                  className="flex-1 py-4 rounded-2xl bg-white/5 text-[10px] font-bold text-gray-400 uppercase tracking-widest"
                >
                  Cancel
                </button>
                <button 
                  onClick={adjustTime}
                  className="flex-1 py-4 rounded-2xl bg-blue-600 text-[10px] font-bold text-white uppercase tracking-widest shadow-lg shadow-blue-500/20"
                >
                  Save
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
