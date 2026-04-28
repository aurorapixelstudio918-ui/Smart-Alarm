'use client';

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, MessageSquare, Clock, Cloud, Calendar, X, Volume2, Sun, CloudRain, CloudSun, CloudDrizzle, CloudLightning, CloudSnow, CloudFog } from 'lucide-react';
import { useAppStore } from '@/lib/store';
import { useShallow } from 'zustand/react/shallow';

interface AssistantBriefingProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AssistantBriefing({ isOpen, onClose }: AssistantBriefingProps) {
  const [briefing, setBriefing] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const activeAlarms = useAppStore(useShallow(state => state.alarms.filter(a => a.isActive)));
  const weather = useAppStore(state => state.weather);

  const generateBriefing = React.useCallback(async () => {
    setIsLoading(true);
    
    // Simulasi loading sebentar agar terasa "berpikir"
    await new Promise(resolve => setTimeout(resolve, 1500));

    // LOGIKA LOKAL (Zero API Cost)
    const hour = new Date().getHours();
    let greeting = "Good morning";
    if (hour >= 12 && hour < 17) greeting = "Good afternoon";
    if (hour >= 17) greeting = "Good evening";

    const activeCount = activeAlarms.length;
    const nextAlarm = activeAlarms[0];

    const weatherContext = weather ? ` It's currently ${weather.temp}°C and ${weather.condition.toLowerCase()}. ${weather.isRaining ? "I suggest taking an umbrella if you're heading out." : "Looks like a great day to stay focused!"}` : "";

    const localBriefing = activeCount > 0 
      ? `Hello! ${greeting}. You have ${activeCount} active ${activeCount === 1 ? 'schedule' : 'schedules'} today. Your next activity is "${nextAlarm.label}" scheduled for ${nextAlarm.time}.${weatherContext} Shall I prepare your smart briefing?`
      : `Hello! ${greeting}. I don't see any active alarms yet. ${weatherContext} Would you like to scan your schedule or set a new one?`;

    setBriefing(localBriefing);
    setIsLoading(false);
  }, [activeAlarms, weather]);

  useEffect(() => {
    let isMounted = true;
    if (isOpen && !briefing && !isLoading) {
      // Menghindari cascading render error dengan pemanggilan async/timeout
      const timer = setTimeout(() => {
        generateBriefing();
      }, 0);
      return () => { 
        isMounted = false;
        clearTimeout(timer);
      };
    }
  }, [isOpen, briefing, isLoading, generateBriefing]);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/95 backdrop-blur-xl"
          />
          
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-[340px] flex flex-col items-center text-center"
          >
            {/* Pulsing AI Core */}
            <div className="relative mb-12">
              <motion.div 
                animate={{ 
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{ duration: 4, repeat: Infinity }}
                className="absolute inset-0 bg-blue-500 rounded-full blur-[40px]"
              />
              <div className="relative w-24 h-24 bg-gradient-to-tr from-blue-600 to-indigo-600 rounded-[2rem] flex items-center justify-center shadow-2xl border border-blue-400/30">
                <Sparkles size={48} className="text-white" />
              </div>
            </div>

            {isLoading ? (
              <div className="space-y-4 w-full">
                <div className="h-4 bg-white/10 rounded-full w-3/4 mx-auto animate-pulse" />
                <div className="h-4 bg-white/10 rounded-full w-full animate-pulse" />
                <div className="h-4 bg-white/10 rounded-full w-1/2 mx-auto animate-pulse" />
              </div>
            ) : (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-8"
              >
                <div className="text-center w-full">
                  <h2 className="text-[10px] font-bold text-blue-400 uppercase tracking-[0.3em] mb-6">Gemini Intelligent Response</h2>
                  <div className="relative bg-white/5 border border-white/10 rounded-[2rem] rounded-tl-none p-6 text-left shadow-2xl">
                    <p className="text-lg font-display font-medium leading-relaxed text-white">
                      {briefing}
                    </p>
                    {/* Chat Bubble Tail */}
                    <div className="absolute top-0 -left-2 w-4 h-4 bg-white/5 border-l border-t border-white/10 rotate-[-15deg]" />
                  </div>
                </div>

                {/* Quick Info Grid */}
                <div className="grid grid-cols-2 gap-3">
                  <InfoItem 
                    icon={weather ? (() => {
                      const props = { size: 16 };
                      switch(weather.icon) {
                        case 'Sun': return <Sun {...props} />;
                        case 'CloudSun': return <CloudSun {...props} />;
                        case 'CloudRain': return <CloudRain {...props} />;
                        case 'CloudDrizzle': return <CloudDrizzle {...props} />;
                        case 'CloudLightning': return <CloudLightning {...props} />;
                        case 'CloudSnow': return <CloudSnow {...props} />;
                        case 'CloudFog': return <CloudFog {...props} />;
                        default: return <Cloud {...props} />;
                      }
                    })() : <Cloud size={16} />} 
                    label={weather?.condition || "Cloudy"} 
                    value={`${weather?.temp || 24}°C`} 
                    color={weather?.isRaining ? "text-blue-400" : "text-amber-400"} 
                  />
                  <InfoItem icon={<Calendar size={16} />} label="Calendar" value="No Events" color="text-rose-400" />
                </div>

                <div className="flex flex-col gap-4">
                  <button 
                    onClick={onClose}
                    className="w-full bg-white text-black font-bold h-14 rounded-2xl flex items-center justify-center gap-2"
                  >
                    <Volume2 size={20} />
                    DENGARKAN AGENDA
                  </button>
                  <button 
                    onClick={onClose}
                    className="text-xs font-bold text-gray-500 uppercase tracking-widest p-4"
                  >
                    Tutup
                  </button>
                </div>
              </motion.div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

function InfoItem({ icon, label, value, color }: { icon: React.ReactNode, label: string, value: string, color: string }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-3 flex flex-col items-center gap-1">
      <div className={color}>{icon}</div>
      <span className="text-[10px] font-bold text-gray-500 uppercase">{label}</span>
      <span className="text-sm font-display font-medium">{value}</span>
    </div>
  );
}
