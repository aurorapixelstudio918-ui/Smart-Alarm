'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import MobileShell from '@/components/mobile-shell/MobileShell';
import Dashboard from '@/features/dashboard/Dashboard';
import AddAlarmModal from '@/features/alarm/AddAlarmModal';
import AssistantBriefing from '@/features/assistant/AssistantBriefing';
import StopWatchTimer from '@/features/tools/StopWatchTimer';
import WindDown from '@/features/events/WindDown';
import AIScan from '@/features/vision/AIScan';
import { useAppStore } from '@/lib/store';
import { Timer, LayoutGrid, Palette, Bell, Clock, Calendar, Users, Settings, Sparkles } from 'lucide-react';

export default function Home() {
  const { isAIScanning, setIsAIScanning, windDownMode, setWindDownMode } = useAppStore();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [editingAlarmId, setEditingAlarmId] = useState<string | null>(null);
  const [isAssistantOpen, setIsAssistantOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'alarm' | 'timer' | 'group' | 'settings'>('alarm');

  const openAddModal = (id: string | null = null) => {
    setEditingAlarmId(id);
    setIsAddModalOpen(true);
  };

  const closeAddModal = () => {
    setIsAddModalOpen(false);
    setEditingAlarmId(null);
  };

  return (
    <main className="min-h-screen">
      <MobileShell>
        <div className="h-full flex flex-col">
          <div className="flex-1 overflow-hidden">
            {activeTab === 'alarm' && (
              <Dashboard 
                onAddClick={() => openAddModal()} 
                onEditClick={(id) => openAddModal(id)}
                onAssistantClick={() => setIsAssistantOpen(true)}
              />
            )}
            {activeTab === 'timer' && (
              <StopWatchTimer />
            )}
            {activeTab === 'group' && (
              <div className="p-8 text-center">
                <h2 className="text-xl font-display font-medium text-white mb-4">Group Activities</h2>
                <p className="text-gray-500">You are not part of any group yet.</p>
              </div>
            )}
            {activeTab === 'settings' && (
              <div className="p-8 text-center text-white">
                <h2 className="text-xl font-display font-medium mb-4">App Settings</h2>
                <div className="space-y-4">
                  <div className="p-4 bg-white/5 rounded-xl text-left border border-white/10">
                    <p className="text-xs font-bold text-gray-500 uppercase mb-2">User Profile</p>
                    <p className="text-sm">aurorapixel.studio918@gmail.com</p>
                  </div>
                  <div className="p-4 bg-white/5 rounded-xl text-left border border-white/10">
                    <p className="text-xs font-bold text-gray-500 uppercase mb-2">AI Voice</p>
                    <p className="text-sm">Premium Gemini (Female)</p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Bottom Nav Simulation */}
          <div className="h-[75px] bg-[#020202] border-t border-white/5 flex items-center justify-around px-2 relative z-10 shrink-0">
            <NavItem 
              icon={<Clock size={20} />} 
              label="Alarm" 
              active={activeTab === 'alarm'} 
              onClick={() => setActiveTab('alarm')}
            />
            <NavItem 
              icon={<Timer size={20} />} 
              label="Timer" 
              active={activeTab === 'timer'} 
              onClick={() => setActiveTab('timer')}
            />
            
            <div className="relative -mt-6">
              <motion.div 
                onClick={() => setIsAIScanning(true)}
                whileTap={{ scale: 0.9 }}
                className="w-[68px] h-[64px] bg-[#0a0a0a] border border-blue-500/30 rounded-2xl flex flex-col items-center justify-center cursor-pointer shadow-[0_0_20px_rgba(59,130,246,0.15)] group"
              >
                <div className="relative mb-1">
                  <div className="absolute inset-0 bg-blue-500/20 blur-md rounded-full group-hover:bg-blue-500/40 transition-all" />
                  <Sparkles size={22} className="text-blue-500 relative z-10" />
                </div>
                <span className="text-[8px] font-bold text-blue-500 tracking-wider">AI SCAN</span>
              </motion.div>
            </div>

            <NavItem 
              icon={<Users size={20} />} 
              label="Group" 
              active={activeTab === 'group'} 
              onClick={() => setActiveTab('group')}
            />
            <NavItem 
              icon={<Settings size={20} />} 
              label="Settings" 
              active={activeTab === 'settings'} 
              onClick={() => setActiveTab('settings')}
            />
          </div>
        </div>
        
        <AddAlarmModal 
          key={editingAlarmId || 'new'}
          isOpen={isAddModalOpen} 
          onClose={closeAddModal} 
          editingAlarmId={editingAlarmId}
        />

        <AssistantBriefing 
          isOpen={isAssistantOpen}
          onClose={() => setIsAssistantOpen(false)}
        />

        <AIScan 
          isOpen={isAIScanning}
          onClose={() => setIsAIScanning(false)}
        />

        <AnimatePresence>
          {windDownMode && <WindDown />}
        </AnimatePresence>
      </MobileShell>
    </main>
  );
}

function NavItem({ icon, label, active = false, onClick }: { icon: React.ReactNode, label: string, active?: boolean, onClick: () => void }) {
  return (
    <div 
      onClick={onClick}
      className={`flex flex-col items-center gap-1 cursor-pointer transition-all duration-300 ${active ? 'text-yellow-500' : 'text-gray-600 hover:text-gray-400'}`}
    >
      <div className="relative">
        {icon}
        {active && (
          <motion.div 
            layoutId="nav-dot"
            className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1 h-1 bg-yellow-500 rounded-full shadow-[0_0_8px_rgba(234,179,8,0.8)]"
          />
        )}
      </div>
      <span className={`text-[8px] font-bold uppercase tracking-[0.15em] mt-1 ${active ? 'text-yellow-500' : 'text-gray-600'}`}>{label}</span>
    </div>
  );
}
