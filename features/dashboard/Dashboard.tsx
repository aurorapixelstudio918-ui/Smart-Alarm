'use client';

import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useAppStore } from '@/lib/store';
import { Plus, Clock, Calendar, Users, Sparkles, Settings, ListFilter, Sun, Cloud, CloudRain, CloudSun, CloudDrizzle, CloudLightning, CloudSnow, CloudFog, MapPin } from 'lucide-react';
import { format, parse, isBefore, isAfter, addMinutes, isTomorrow, isWeekend } from 'date-fns';
import { fetchWeather } from '@/lib/weather';
import RingingOverlay from '@/features/alarm/RingingOverlay';
import MorningRoutine from '@/features/dashboard/MorningRoutine';
import AmbientSounds from '@/features/tools/AmbientSounds';

interface DashboardProps {
  onAddClick: () => void;
  onEditClick: (id: string) => void;
  onAssistantClick: () => void;
}

export default function Dashboard({ onAddClick, onEditClick, onAssistantClick }: DashboardProps) {
  const { 
    alarms, toggleAlarm, weather, setWeather, 
    ringingAlarmId, setRingingAlarmId, dismissedAlarms,
    routineMode, focusMode, setFocusMode,
    setWindDownMode
  } = useAppStore();
  const [mounted, setMounted] = React.useState(false);

  React.useEffect(() => {
    const mountTimer = setTimeout(() => setMounted(true), 0);
    
    // Fetch Weather (Optimized to prevent battery drain)
    const updateWeather = async () => {
      try {
        if (navigator.geolocation) {
          // Check if coordinates already exist in store or local cache to avoid constant GPS activation
          navigator.geolocation.getCurrentPosition(
            async (pos) => {
              const { latitude, longitude } = pos.coords;
              const data = await fetchWeather(latitude, longitude);
              setWeather(data);
            },
            async () => {
              const data = await fetchWeather(); // Fallback to Jakarta
              setWeather(data);
            },
            { 
              timeout: 10000, 
              enableHighAccuracy: false, // Use cellular/WiFi, much faster and cooler (less heat)
              maximumAge: 1000 * 60 * 30 // Cache position for 30 minutes
            }
          );
        } else {
          const data = await fetchWeather();
          setWeather(data);
        }
      } catch (e) {
        console.warn('Weather update internal error:', e);
      }
    };
    
    updateWeather();
    const weatherInterval = setInterval(updateWeather, 15 * 60 * 1000);

    // Alarm Monitoring
    const alarmInterval = setInterval(() => {
      const date = new Date();
      const timeNow = format(date, 'HH:mm');
      alarms.forEach(alarm => {
        if (alarm.isActive && alarm.time === timeNow && !dismissedAlarms.includes(alarm.id)) {
          if (ringingAlarmId !== alarm.id) {
            setRingingAlarmId(alarm.id);
          }
        }
      });

      // Adaptive Focus Mode Detection
      const currentActiveMeeting = alarms.find(a => a.isActive && a.type === 'meeting' && a.time === timeNow);
      if (currentActiveMeeting && !focusMode) {
        setFocusMode(true);
      }

      // Night Ritual Trigger: suggest wind down at 22:00
      if (timeNow === '22:00' && date.getSeconds() === 0) {
        setWindDownMode(true);
      }
    }, 1000);

    return () => {
      clearTimeout(mountTimer);
      clearInterval(weatherInterval);
      clearInterval(alarmInterval);
    };
  }, [setWeather, alarms, dismissedAlarms, ringingAlarmId, setRingingAlarmId, focusMode, setFocusMode, setWindDownMode]);

  const currentTime = mounted ? format(new Date(), 'HH:mm') : '--:--';
  const currentDate = mounted ? format(new Date(), 'EEEE, MMMM dd') : '...';

  // Logic for dynamic activities: sort by time, hide passed, highlight current
  const now = new Date();
  const sortedAlarms = [...alarms]
    .filter(alarm => {
      // Hide if time passed more than 1 minute ago (buffer)
      const alarmDate = parse(alarm.time, 'HH:mm', now);
      return isAfter(alarmDate, addMinutes(now, -1));
    })
    .sort((a, b) => {
      const timeA = parse(a.time, 'HH:mm', now);
      const timeB = parse(b.time, 'HH:mm', now);
      return timeA.getTime() - timeB.getTime();
    });

  const isAlarmTriggering = (timeStr: string) => {
    const alarmDate = parse(timeStr, 'HH:mm', now);
    const diff = Math.abs(now.getTime() - alarmDate.getTime());
    return diff < 60000; // Trigger for 1 minute
  };

  return (
    <div className={`flex flex-col h-full font-sans transition-colors duration-1000 ${focusMode ? 'bg-[#00050a]' : 'bg-[#050505]'}`}>
      {/* Ringing Overlay */}
      <RingingOverlay />
      
      {/* Routine Mode */}
      <AnimatePresence>
        {routineMode && <MorningRoutine />}
      </AnimatePresence>

      {/* Top Bar AI Assistant - Persistent and Elegant */}
      <div 
        onClick={onAssistantClick}
        className={`px-6 py-3 border-b transition-all duration-500 ${
          focusMode ? 'bg-blue-900/20 border-blue-500/20' : 'bg-black/40 border-white/5'
        } backdrop-blur-sm flex items-center justify-between cursor-pointer group`}
      >
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className={`absolute inset-0 blur-md rounded-full animate-pulse ${focusMode ? 'bg-indigo-500/40' : 'bg-blue-500/40'}`} />
            <Sparkles size={18} className={`${focusMode ? 'text-indigo-400' : 'text-blue-400'} relative z-10`} />
          </div>
          <span className={`text-[10px] font-bold tracking-[0.2em] transition-colors ${
            focusMode ? 'text-indigo-200/70' : 'text-blue-200/70'
          }`}>
            {focusMode ? 'DEEP FOCUS ACTIVE' : 'Smart alarm active'}
          </span>
        </div>
        {focusMode ? (
          <button 
            onClick={(e) => { e.stopPropagation(); setFocusMode(false); }}
            className="text-[8px] font-bold text-indigo-400 border border-indigo-400/30 px-2 py-0.5 rounded-full"
          >
            END SESSION
          </button>
        ) : (
          <div className="flex gap-1">
            <div className="w-1 h-1 rounded-full bg-blue-400/40" />
            <div className="w-1 h-1 rounded-full bg-blue-400/60" />
            <div className="w-1 h-1 rounded-full bg-blue-400 animate-pulse" />
          </div>
        )}
      </div>

      <div className="px-6 py-4 flex flex-col flex-1 overflow-hidden">
        
        {/* Restored Smart Assistant Banner - Now Dynamic & Functional */}
        <div className="relative p-[1px] overflow-hidden rounded-2xl mb-6 group cursor-pointer" onClick={onAssistantClick}>
          {/* Animated Rainbow Border Stroke */}
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute inset-[-150%] bg-[conic-gradient(from_0deg,#4285F4,#34A853,#FBBC05,#EA4335,#4285F4)] opacity-60 blur-sm"
          />
          
          <div className="relative bg-[#0a0a0a] rounded-[calc(1rem-1px)] p-4 h-full">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <div className={`p-1 rounded-lg ${focusMode ? 'bg-indigo-500/10' : 'bg-blue-500/10'}`}>
                  <Sparkles size={14} className={focusMode ? 'text-indigo-400' : 'text-blue-400'} />
                </div>
                <span className="text-[10px] font-bold text-gray-300 tracking-[0.2em] uppercase">
                  {focusMode ? 'Focus Insights' : 'Smart Overview'}
                </span>
              </div>
              <div className="flex gap-1">
                <span className={`w-1 h-1 rounded-full animate-pulse ${focusMode ? 'bg-indigo-400/50' : 'bg-blue-400/50'}`} />
                <span className={`w-1 h-1 rounded-full animate-pulse delay-75 ${focusMode ? 'bg-indigo-400' : 'bg-blue-400'}`} />
              </div>
            </div>
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                {mounted ? (() => {
                  const activeCount = alarms.filter(a => a.isActive).length;
                  const nextAlarm = sortedAlarms[0];

                  // Adaptive Alarm / Holiday Logic
                  const isSun = new Date().getDay() === 0;
                  const adaptiveText = isSun ? " It's Sunday. Should we adjust your routine?" : "";

                  return (
                    <p className="text-[12px] text-gray-400 leading-relaxed font-medium">
                      {focusMode 
                        ? "Deep Focus Mode is ON. All distracting alerts are silenced. Enjoy your productive session."
                        : activeCount > 0 
                          ? `You have ${activeCount} active ${activeCount === 1 ? 'schedule' : 'schedules'}. Next: ${nextAlarm?.label || 'Alarm'} at ${nextAlarm?.time || '--:--'}.${adaptiveText}`
                          : "No active alarms. Tap the '+' button to set a new smart activity."
                      }
                    </p>
                  );
                })() : (
                  <p className="text-[12px] text-gray-400 leading-relaxed font-medium">
                    Syncing your schedules...
                  </p>
                )}
                
                <div className="mt-4 flex gap-2">
                  <div className={`w-6 h-6 rounded-md bg-white/5 border border-white/10 flex items-center justify-center`}>
                    <div className={`w-1 h-1 rounded-full animate-pulse ${focusMode ? 'bg-indigo-500' : 'bg-blue-500'}`} />
                  </div>
                  {!focusMode && (
                    <div className="w-6 h-6 rounded-md bg-white/5 border border-white/10 flex items-center justify-center">
                      <Plus size={12} className="text-gray-500" />
                    </div>
                  )}
                </div>
              </div>

              {/* Line-Art Weather Visual - Seamlessly Integrated */}
              {mounted && weather && (
                <div className="flex flex-col items-center gap-1 min-w-[60px] pt-1">
                   <div className="relative group/weather">
                    {/* Visual Glow */}
                    <div className={`absolute inset-0 blur-lg opacity-25 ${weather.isRaining ? 'bg-blue-400' : 'bg-amber-400'}`} />
                    
                    <svg width="42" height="42" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative z-10 transition-transform group-hover:scale-110 duration-500">
                      {/* Custom Weather paths matching the 'Line-Art' Reference */}
                      {weather.icon === 'Sun' || weather.icon === 'CloudSun' ? (
                        <>
                          <circle cx="12" cy="12" r="5" stroke={weather.isRaining ? "#60A5FA" : "#FBBF24"} strokeWidth="1" strokeLinecap="round" className={!weather.isRaining ? "animate-pulse" : ""} />
                          {Array.from({ length: 8 }).map((_, i) => (
                            <line key={i} x1="12" y1="4" x2="12" y2="2" stroke="#FBBF24" strokeWidth="1" strokeLinecap="round" transform={`rotate(${i * 45} 12 12)`} opacity="0.6" />
                          ))}
                        </>
                      ) : null}
                      
                      {weather.icon !== 'Sun' && (
                        <path 
                          d="M18 16c2.2 0 4-1.8 4-4s-1.8-4-4-4c-.4 0-.8.1-1.2.2C16.1 5.4 13.3 4 10 4c-3.3 0-6.1 1.9-7.4 4.7C1.5 9.1 1 10.5 1 12c0 2.8 2.2 5 5 5h12c.3 0 .6 0 .9-.1" 
                          stroke={weather.isRaining ? "#60A5FA" : "white"} 
                          strokeWidth="1.2" 
                          strokeLinecap="round" 
                          strokeLinejoin="round"
                          opacity="0.8"
                        />
                      )}

                      {weather.isRaining && (
                        <>
                          <line x1="8" y1="19" x2="8" y2="21" stroke="#60A5FA" strokeWidth="1" strokeLinecap="round" className="animate-bounce" />
                          <line x1="12" y1="20" x2="12" y2="22" stroke="#60A5FA" strokeWidth="1" strokeLinecap="round" className="animate-bounce delay-75" />
                          <line x1="16" y1="19" x2="16" y2="21" stroke="#60A5FA" strokeWidth="1" strokeLinecap="round" className="animate-bounce delay-150" />
                        </>
                      )}
                    </svg>
                  </div>
                  <div className="flex flex-col items-center">
                    <span className="text-2xl font-display font-thin text-white tracking-tighter leading-none">{weather.temp}°</span>
                    <span className="text-[7px] font-bold text-gray-500 uppercase tracking-widest mt-1">{weather.condition}</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Centered High-Tech Clock Section - Proportional & Elegant (Original Style) */}
        <div className="flex flex-col items-center justify-center py-2 mb-4 relative">
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-yellow-400/90 text-[10px] font-bold uppercase tracking-[0.6em] mb-1 ml-2"
          >
            {currentDate}
          </motion.span>
          <div className="relative">
            {/* High-tech Deep Glow */}
            <div className="absolute inset-0 bg-blue-600/10 blur-[80px] rounded-full scale-150 animate-pulse" />
            
            {/* Original Display Sans Font - Precise Size (95pt) */}
            <h1 className="text-[95pt] font-display font-medium tracking-tighter text-blue-400 tabular-nums relative z-10 drop-shadow-[0_0_35px_rgba(96,165,250,0.6)] select-none leading-none">
              {currentTime}
            </h1>
          </div>
        </div>

        {/* Alarm List Section - More Compact */}
        <div className="flex items-center justify-between mb-4 px-1">
          <h2 className="text-[10px] font-bold text-gray-500 uppercase tracking-[0.3em]">Upcoming Activities</h2>
          <motion.button 
            whileTap={{ scale: 0.95 }}
            onClick={onAddClick}
            className="w-7 h-7 bg-white/5 border border-white/10 rounded-lg flex items-center justify-center text-white/40 hover:text-white transition-colors"
          >
            <Plus size={16} />
          </motion.button>
        </div>

        {/* Ambient Tools */}
        <AmbientSounds />

        <div className="space-y-4 flex-1 overflow-y-auto overflow-x-hidden scrollbar-hide pb-20 no-scrollbar mt-4">
          <style jsx global>{`
            .no-scrollbar::-webkit-scrollbar { display: none; }
            .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          `}</style>
          {mounted && sortedAlarms.map((alarm, index) => {
            const isActiveNow = isAlarmTriggering(alarm.time);
            return (
              <motion.div
                key={alarm.id}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className={`group relative p-[1px] rounded-xl overflow-hidden transition-all duration-500 ${
                  isActiveNow ? 'animate-pulse' : ''
                }`}
              >
                {/* Triggered Red Animated Border (Gemini-style but Red) */}
                {isActiveNow && (
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-[-200%] bg-[conic-gradient(from_0deg,#ff0000,#ff4444,#880000,#ff0000)] opacity-80 blur-md"
                  />
                )}

                <div 
                  onClick={() => onEditClick(alarm.id)}
                  className={`relative px-4 py-4 rounded-[calc(0.75rem-1px)] border transition-all duration-300 cursor-pointer ${
                    isActiveNow 
                      ? 'bg-red-950/40 border-red-500/50 shadow-[0_0_30px_rgba(255,0,0,0.4)]' 
                      : alarm.isActive 
                        ? 'bg-white/[0.03] border-white/10' 
                        : 'bg-transparent border-white/5 opacity-40 hover:opacity-60'
                  }`}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-4">
                      <h3 className={`text-2xl font-mono font-bold tabular-nums ${
                        isActiveNow ? 'text-red-400 drop-shadow-[0_0_10px_rgba(255,0,0,0.8)]' : alarm.isActive ? 'text-white' : 'text-gray-500'
                      }`}>
                        {alarm.time}
                      </h3>
                      <div className="flex flex-col">
                        <span className={`text-[10px] font-bold uppercase tracking-widest truncate max-w-[120px] ${
                          isActiveNow ? 'text-red-300' : 'text-gray-400'
                        }`}>
                          {alarm.label}
                        </span>
                        <div className="flex gap-0.5 mt-1.5 ">
                          {[1,2,3,4,5,6,0].map(d => (
                            <div key={d} className={`w-1 h-1 rounded-full ${alarm.days.includes(d) ? (isActiveNow ? 'bg-red-400' : (alarm.isActive ? 'bg-blue-400' : 'bg-gray-600')) : 'bg-white/5'}`} />
                          ))}
                        </div>
                      </div>
                    </div>
                    
                    {/* Toggle Button */}
                    <button 
                      onClick={() => toggleAlarm(alarm.id)}
                      className={`w-10 h-5.5 rounded-full transition-all relative border ${
                        isActiveNow
                          ? 'bg-red-600/30 border-red-500/50'
                          : alarm.isActive 
                            ? 'bg-blue-600/20 border-blue-500/50' 
                            : 'bg-white/5 border-white/10'
                      }`}
                    >
                      <motion.div 
                        layout
                        className={`absolute top-0.5 w-4 h-4 rounded-full transition-all ${
                          isActiveNow 
                            ? 'right-0.5 bg-red-400 shadow-[0_0_10px_rgba(255,0,0,0.8)]'
                            : alarm.isActive ? 'right-0.5 bg-blue-400 shadow-[0_0_8px_rgba(96,165,250,0.8)]' : 'left-0.5 bg-gray-600'
                        }`} 
                      />
                    </button>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
