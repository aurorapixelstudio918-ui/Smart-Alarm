'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Clock, Calendar, Check, Wand2 } from 'lucide-react';
import { useAppStore } from '@/lib/store';

interface AddAlarmModalProps {
  isOpen: boolean;
  onClose: () => void;
  editingAlarmId?: string | null;
}

const DAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];

export default function AddAlarmModal({ isOpen, onClose, editingAlarmId }: AddAlarmModalProps) {
  const { alarms, addAlarm, updateAlarm } = useAppStore();
  
  const editingAlarm = alarms.find(a => a.id === editingAlarmId);
  
  const [time, setTime] = useState(editingAlarm?.time || '07:00');
  const [label, setLabel] = useState(editingAlarm?.label || '');
  const [selectedDays, setSelectedDays] = useState<number[]>(editingAlarm?.days || [1, 2, 3, 4, 5]);
  const [isSmart, setIsSmart] = useState(editingAlarm?.isSmart ?? true);
  const [type, setType] = useState<'wake' | 'meeting' | 'schedule' | 'event'>(editingAlarm?.type || 'wake');

  const toggleDay = (idx: number) => {
    setSelectedDays(prev => 
      prev.includes(idx) ? prev.filter(d => d !== idx) : [...prev, idx]
    );
  };

  const handleSave = () => {
    if (editingAlarmId) {
      updateAlarm(editingAlarmId, {
        time,
        label: label || 'Updated Activity',
        days: selectedDays,
        isSmart,
        type
      });
    } else {
      addAlarm({
        time,
        label: label || 'New Activity',
        days: selectedDays,
        isActive: true,
        type,
        isSmart
      });
    }
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center sm:items-center p-0 sm:p-4">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-[92%] max-w-[380px] bg-[#0d0d0d] border-t border-x sm:border border-white/10 rounded-t-[2.5rem] sm:rounded-[2.5rem] p-6 pb-8 shadow-2xl overflow-hidden mb-4 sm:mb-0"
          >
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-display font-medium text-gray-200">
                {editingAlarmId ? 'Edit Activity' : 'Set New Activity'}
              </h2>
              <button 
                onClick={onClose}
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <X size={18} className="text-gray-400" />
              </button>
            </div>

            {/* Time Input Section - Reverted to Typing based for precision */}
            <div className="flex flex-col items-center mb-8">
              <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-3 block">Set Activity Time</label>
              <div className="relative group">
                <div className="absolute inset-0 bg-blue-600/10 blur-2xl rounded-full scale-110 opacity-0 group-focus-within:opacity-100 transition-opacity" />
                <input 
                  type="time" 
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="relative z-10 text-6xl font-display font-medium text-blue-400 bg-transparent border-none focus:ring-0 cursor-pointer tabular-nums text-center"
                  style={{ colorScheme: 'dark' }}
                />
              </div>
            </div>

            {/* Label Input */}
            <div className="mb-4">
              <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-1.5 block ml-1">Alarm Label</label>
              <input 
                type="text"
                placeholder="Ex: Morning Meeting"
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-blue-500/50 transition-all placeholder:text-gray-600"
              />
            </div>

            {/* Repeat Days */}
            <div className="mb-5">
              <label className="text-[9px] font-bold text-gray-500 uppercase tracking-widest mb-1.5 block ml-1">Repeat Schedule</label>
              <div className="flex justify-between px-1">
                {DAYS.map((day, i) => (
                  <button
                    key={i}
                    onClick={() => toggleDay(i)}
                    className={`w-8.5 h-8.5 rounded-full flex items-center justify-center text-[10px] font-bold transition-all duration-300 border ${
                      selectedDays.includes(i) 
                        ? 'bg-blue-600 border-blue-400 text-white shadow-[0_0_15px_rgba(37,99,235,0.3)]' 
                        : 'bg-white/5 border-white/5 text-gray-600'
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>

            {/* Smart Mode Toggle - Now Compact & Blue */}
            <div className="flex items-center justify-between p-3.5 bg-blue-600/5 border border-blue-500/20 rounded-xl mb-6">
              <div className="flex gap-3 items-center">
                <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <Wand2 size={16} className="text-blue-400" />
                </div>
                <div>
                  <h4 className="text-[11px] font-bold text-blue-100 uppercase tracking-wide">AI Briefing</h4>
                  <p className="text-[8px] text-blue-300/50 uppercase font-bold tracking-tight">Active Recap</p>
                </div>
              </div>
              <button 
                onClick={() => setIsSmart(!isSmart)}
                className={`w-9 h-5 rounded-full transition-all relative border ${
                  isSmart ? 'bg-blue-600 border-blue-400 shadow-[0_0_10px_rgba(37,99,235,0.3)]' : 'bg-white/10 border-white/5'
                }`}
              >
                <div className={`absolute top-0.5 w-3.5 h-3.5 bg-white rounded-full transition-all ${
                  isSmart ? 'right-0.5' : 'left-0.5'
                }`} />
              </button>
            </div>

            {/* Save Button - Changed to Solid Blue & Smaller */}
            <button 
              onClick={handleSave}
              className="w-full bg-blue-600 text-white font-bold h-12 rounded-xl flex items-center justify-center gap-2 hover:bg-blue-500 transition-all shadow-[0_8px_16px_rgba(37,99,235,0.2)] active:scale-[0.98] text-sm tracking-wide"
            >
              <Check size={18} strokeWidth={3} />
              SAVE ALARM
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
