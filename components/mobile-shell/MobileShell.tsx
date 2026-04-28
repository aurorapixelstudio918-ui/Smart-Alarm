'use client';

import React from 'react';
import { motion } from 'motion/react';
import { Battery, Wifi, Signal } from 'lucide-react';

interface MobileShellProps {
  children: React.ReactNode;
}

export default function MobileShell({ children }: MobileShellProps) {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#050505] lg:bg-[#0a0a0a] lg:p-4 text-white">
      {/* Physical Device Frame - Only visible on Desktop/Website (lg breakpoint) */}
      <div className="relative w-full h-full lg:h-auto lg:max-w-[400px] lg:aspect-[9/19] bg-black lg:border-[6px] lg:border-[#1a1a1a] lg:rounded-[3rem] lg:shadow-[0_0_50px_rgba(0,0,0,1)] overflow-hidden transition-all duration-500">
        
        {/* Notch/Dynamic Island Area - Hidden on Mobile/Tablet */}
        <div className="hidden lg:flex absolute top-0 left-1/2 -translate-x-1/2 w-[120px] h-[30px] bg-black rounded-b-[1.5rem] z-50 items-center justify-center">
          <div className="w-[40px] h-[4px] bg-[#1a1a1a] rounded-full" />
        </div>

        {/* Status Bar - Hidden on Mobile/Tablet (Real devices have their own) */}
        <div className="hidden lg:flex absolute top-0 left-0 right-0 h-[40px] px-8 items-center justify-between z-40 text-[10px] font-medium opacity-80 mt-1">
          <span>9:41</span>
          <div className="flex items-center gap-2">
            <Signal size={12} />
            <Wifi size={12} />
            <Battery size={14} className="rotate-90" />
          </div>
        </div>

        {/* Content Area - Full screen on Mobile/Tablet, Framed on Desktop */}
        <div className="w-full h-screen lg:h-full lg:pt-10 lg:pb-6 overflow-y-auto scrollbar-hide bg-[#050505] flex flex-col items-center">
          <div className="w-full h-full max-w-2xl flex flex-col">
            {children}
          </div>
        </div>

        {/* Home Indicator - Hidden on Mobile/Tablet */}
        <div className="hidden lg:block absolute bottom-2 left-1/2 -translate-x-1/2 w-[120px] h-[4px] bg-white/20 rounded-full z-40" />
      </div>

      {/* Background Decorative Elements - Only visible on Desktop */}
      <div className="hidden lg:block fixed inset-0 pointer-events-none z-[-1] overflow-hidden">
        <div className="absolute top-1/4 -left-1/4 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-1/4 w-[600px] h-[600px] bg-emerald-500/5 rounded-full blur-[120px]" />
      </div>
    </div>
  );
}
