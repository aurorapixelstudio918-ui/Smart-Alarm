import { create } from 'zustand';

export interface Alarm {
  id: string;
  time: string; // HH:mm
  days: number[]; // 0-6 (Sun-Sat)
  label: string;
  isActive: boolean;
  type: 'wake' | 'meeting' | 'schedule' | 'event';
  isSmart: boolean;
}

interface AppState {
  alarms: Alarm[];
  addAlarm: (alarm: Omit<Alarm, 'id'>) => void;
  updateAlarm: (id: string, alarm: Partial<Alarm>) => void;
  toggleAlarm: (id: string) => void;
  deleteAlarm: (id: string) => void;
  assistantStatus: 'idle' | 'listening' | 'speaking';
  setAssistantStatus: (status: 'idle' | 'listening' | 'speaking') => void;
  weather: {
    temp: number;
    condition: string;
    icon: string;
    isRaining: boolean;
  } | null;
  setWeather: (weather: { temp: number; condition: string; icon: string; isRaining: boolean } | null) => void;
  ringingAlarmId: string | null;
  setRingingAlarmId: (id: string | null) => void;
  dismissedAlarms: string[]; // Store IDs dismissed in the current session/minute
  dismissAlarm: (id: string, snooze?: boolean) => void;
  routineMode: boolean;
  setRoutineMode: (val: boolean) => void;
  focusMode: boolean;
  setFocusMode: (val: boolean) => void;
  activeSound: 'none' | 'rain' | 'mountain' | 'beats';
  setActiveSound: (sound: 'none' | 'rain' | 'mountain' | 'beats') => void;
  isAIScanning: boolean;
  setIsAIScanning: (val: boolean) => void;
  windDownMode: boolean;
  setWindDownMode: (val: boolean) => void;
}

export const useAppStore = create<AppState>((set) => ({
  alarms: [
    // ... existing alarms ...
    {
      id: '1',
      time: '06:00',
      days: [1, 2, 3, 4, 5],
      label: 'Wake Up & Briefing',
      isActive: true,
      type: 'wake',
      isSmart: true,
    },
    {
      id: '2',
      time: '09:00',
      days: [1, 3, 5],
      label: 'Strategy Meeting',
      isActive: true,
      type: 'meeting',
      isSmart: false,
    }
  ],
  addAlarm: (alarm) => set((state) => ({
    alarms: [...state.alarms, { ...alarm, id: Math.random().toString(36).substring(7) }]
  })),
  updateAlarm: (id, updatedAlarm) => set((state) => ({
    alarms: state.alarms.map((a) => a.id === id ? { ...a, ...updatedAlarm } : a)
  })),
  toggleAlarm: (id) => set((state) => ({
    alarms: state.alarms.map((a) => a.id === id ? { ...a, isActive: !a.isActive } : a)
  })),
  deleteAlarm: (id) => set((state) => ({
    alarms: state.alarms.filter((a) => a.id !== id)
  })),
  assistantStatus: 'idle',
  setAssistantStatus: (status) => set({ assistantStatus: status }),
  weather: null,
  setWeather: (weather) => set({ weather }),
  ringingAlarmId: null,
  setRingingAlarmId: (id) => set({ ringingAlarmId: id }),
  dismissedAlarms: [],
  dismissAlarm: (id, snooze = false) => set((state) => {
    if (snooze) {
      return { ringingAlarmId: null, dismissedAlarms: [...state.dismissedAlarms, id] };
    }
    const alarm = state.alarms.find(a => a.id === id);
    return { 
      ringingAlarmId: null, 
      dismissedAlarms: [...state.dismissedAlarms, id],
      routineMode: alarm?.type === 'wake' 
    };
  }),
  routineMode: false,
  setRoutineMode: (val) => set({ routineMode: val }),
  focusMode: false,
  setFocusMode: (val) => set({ focusMode: val }),
  activeSound: 'none',
  setActiveSound: (sound) => set({ activeSound: sound }),
  isAIScanning: false,
  setIsAIScanning: (val) => set({ isAIScanning: val }),
  windDownMode: false,
  setWindDownMode: (val) => set({ windDownMode: val }),
}));
