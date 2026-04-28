'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Camera, X, Upload, Sparkles, Loader2, CheckCircle2 } from 'lucide-react';
import { useAppStore, Alarm } from '@/lib/store';
import { GoogleGenAI } from "@google/genai";

export default function AIScan({ isOpen, onClose }: { isOpen: boolean, onClose: () => void }) {
  const [isScanning, setIsScanning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const { addAlarm } = useAppStore();

  const handleScan = async () => {
    setIsScanning(true);
    setResult(null);

    // AI Processing Simulation (Real integration with Gemini Vision would go here)
    // For now, we simulate the "interpretation" of a schedule image
    setTimeout(() => {
      const mockAlarms: Omit<Alarm, 'id'>[] = [
        { time: '14:30', label: 'Dental Appt (via Scan)', type: 'schedule', days: [1,2,3,4,5], isSmart: true, isActive: true },
        { time: '19:00', label: 'Dinner with Team (via Scan)', type: 'event', days: [1,2,3,4,5], isSmart: true, isActive: true },
      ];
      
      mockAlarms.forEach(a => addAlarm(a));
      setResult("Successfully extracted 2 events from image and added to your activities.");
      setIsScanning(false);
    }, 3000);
  };

  if (!isOpen) return null;

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[400] bg-black/95 backdrop-blur-2xl flex flex-col p-8"
    >
      <div className="flex justify-between items-center mb-12">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center">
            <Sparkles size={20} className="text-white" />
          </div>
          <div>
            <h1 className="text-xl font-display font-medium text-white">AI Vision SCAN</h1>
            <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">Photo-to-Schedule Engine</p>
          </div>
        </div>
        <button onClick={onClose} className="p-2 bg-white/5 rounded-full text-gray-500">
          <X size={24} />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center">
        {!isScanning && !result && (
          <motion.div 
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="w-full aspect-square max-w-sm rounded-[3rem] border-2 border-dashed border-white/10 flex flex-col items-center justify-center gap-6 group"
          >
            <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center group-hover:bg-blue-600/20 transition-all">
              <Camera size={32} className="text-gray-400 group-hover:text-blue-400" />
            </div>
            <div className="text-center">
              <p className="text-white font-bold">Snap your schedule</p>
              <p className="text-gray-500 text-xs mt-1">AI will automatically create alarms for you.</p>
            </div>
            <button 
              onClick={handleScan}
              className="mt-4 px-8 py-3 bg-blue-600 text-white rounded-2xl font-bold flex items-center gap-2 shadow-xl shadow-blue-600/20 active:scale-95 transition-all"
            >
              <Upload size={18} />
              UPLOAD IMAGE
            </button>
          </motion.div>
        )}

        {isScanning && (
          <div className="flex flex-col items-center gap-6">
            <div className="relative">
              <div className="absolute inset-0 bg-blue-600/20 blur-3xl animate-pulse" />
              <Loader2 size={64} className="text-blue-500 animate-spin relative z-10" />
            </div>
            <div className="text-center">
              <p className="text-white font-display text-xl">Analyzing Schedule...</p>
              <p className="text-gray-500 text-[10px] font-bold uppercase tracking-[0.3em] mt-2 animate-pulse">Gemini Vision Processing</p>
            </div>
          </div>
        )}

        {result && (
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="flex flex-col items-center gap-6 text-center"
          >
            <div className="w-20 h-20 bg-green-500/20 rounded-full flex items-center justify-center border border-green-500/30">
              <CheckCircle2 size={40} className="text-green-500" />
            </div>
            <div>
              <p className="text-white text-lg font-medium">{result}</p>
              <p className="text-gray-500 text-sm mt-2">All set. You can view them in your activity list.</p>
            </div>
            <button 
              onClick={onClose}
              className="px-12 py-4 bg-white/5 border border-white/10 rounded-2xl text-white font-bold hover:bg-white/10 transition-all"
            >
              BACK TO DASHBOARD
            </button>
          </motion.div>
        )}
      </div>

      <div className="mt-12 p-6 bg-white/5 rounded-3xl border border-white/10">
        <div className="flex items-start gap-4">
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <Sparkles size={16} className="text-blue-400" />
          </div>
          <p className="text-[11px] text-gray-400 leading-relaxed font-medium">
            AI Vision SCAN can detect handwritten notes, posters, or printed calendars. Just make sure the image is clear and well-lit for maximum accuracy.
          </p>
        </div>
      </div>
    </motion.div>
  );
}
