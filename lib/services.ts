export interface UserProfile {
  id: string;
  name: string;
  email: string;
}

export interface CalendarEvent {
  id: string;
  title: string;
  startTime: string;
  type: 'birthday' | 'meeting' | 'community' | 'family';
}

/**
 * Service Layer untuk abstraksi data.
 * Saat dihubungkan ke parent website "It's Me", 
 * cukup implementasikan interface ini menggunakan 
 * Firebase atau Parent API.
 */
export const ExternalDataService = {
  // Mock data simulation
  getUpcomingEvents: async (): Promise<CalendarEvent[]> => {
    return [
      { id: 'ev1', title: 'Andri Birthday', startTime: '2026-04-20T00:00:00', type: 'birthday' },
      { id: 'ev2', title: 'Community Sync', startTime: '2026-04-21T10:00:00', type: 'community' }
    ];
  },

  getUserProfile: async (): Promise<UserProfile> => {
    return { id: 'usr1', name: 'CEO User', email: 'ceo@itsme.com' };
  }
};
