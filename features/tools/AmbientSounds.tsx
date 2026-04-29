'use client';

import React, { useEffect } from 'react';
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
  const audioRef = React.useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Sumber audio yang sangat stabil dan kompatibel (Direct MP3)
    const audioMap: Record<string, string> = {
      rain: 'https://www.soundjay.com/nature/sounds/rain-07.mp3',
      mountain: 'https://www.soundjay.com/nature/sounds/wind-01.mp3',
      beats: 'https://www.soundjay.com/misc/sounds/bell-ringing-05.mp3',
    };

    if (activeSound !== 'none') {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
      }

      const audio = new Audio();
      
      // Error handling yang lebih detail
      audio.onerror = () => {
        console.error("Gagal memuat audio: " + audioMap[activeSound]);
        // Coba URL alternatif jika gagal
      };

      audio.src = audioMap[activeSound];
      audio.loop = true;
      audio.volume = 0.5;
      audio.preload = 'auto';
      audioRef.current = audio;
      
      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          console.warn("Autoplay dicegah oleh browser, perlu klik sekali lagi:", error);
        });
      }
    } else {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = '';
        audioRef.current = null;
      }
    }

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [activeSound]);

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
