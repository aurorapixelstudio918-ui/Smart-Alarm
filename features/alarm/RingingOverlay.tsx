'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Bell, BellOff, Hourglass, Sparkles } from 'lucide-react';
import { useAppStore } from '@/lib/store';

export default function RingingOverlay() {
  const { ringingAlarmId, alarms, dismissAlarm } = useAppStore();
  
  if (!ringingAlarmId) return null;
  
  const alarm = alarms.find(a => a.id === ringingAlarmId);
  if (!alarm) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 z-[300] bg-black/90 backdrop-blur-3xl flex flex-col items-center justify-center p-8 overflow-hidden"
    >
      {/* Background Animated Ripples */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        {[1, 2, 3].map((i) => (
          <motion.div
            key={i}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 2.5, opacity: [0, 0.2, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: i }}
            className="absolute w-64 h-64 border border-red-500/30 rounded-full"
          />
        ))}
      </div>

      <motion.div 
        initial={{ y: 50, scale: 0.9 }}
        animate={{ y: 0, scale: 1 }}
        className="relative flex flex-col items-center text-center max-w-sm w-full"
      >
        <div className="relative mb-8">
          <div className="absolute inset-0 bg-red-500/20 blur-3xl animate-pulse" />
          <div className="w-24 h-24 bg-red-600 rounded-[2rem] flex items-center justify-center shadow-[0_0_50px_rgba(220,38,38,0.5)] border border-red-400/30">
            <Bell size={48} className="text-white animate-bounce" />
          </div>
        </div>

        <h2 className="text-4xl font-display font-medium text-white mb-2">{alarm.time}</h2>
        <p className="text-sm font-bold text-red-400 uppercase tracking-[0.2em] mb-12">{alarm.label}</p>

        <div className="grid grid-cols-1 w-full gap-4">
          <button 
            onClick={() => dismissAlarm(alarm.id)}
            className="w-full bg-white text-black font-bold h-16 rounded-2xl flex items-center justify-center gap-3 active:scale-[0.98] transition-transform shadow-xl"
          >
            <BellOff size={24} />
            STOP ALARM
          </button>
          
          <button 
            onClick={() => dismissAlarm(alarm.id, true)}
            className="w-full bg-white/10 border border-white/10 text-white font-bold h-16 rounded-2xl flex items-center justify-center gap-3 active:scale-[0.98] transition-transform"
          >
            <Hourglass size={24} />
            SNOOZE (5 MINS)
          </button>
        </div>

        <div className="mt-12 flex items-center gap-2 text-gray-500">
          <Sparkles size={14} className="text-blue-400" />
          <span className="text-[10px] font-bold uppercase tracking-widest">Smart Detection Active</span>
        </div>
      </motion.div>
    </motion.div>
  );
}
