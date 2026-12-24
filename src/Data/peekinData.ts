export type ThemeId = 'default' | 'sunset' | 'lilac';

export interface ThemeConfig {
  id: ThemeId;
  name: string;
  subtitle: string;
  locked: boolean;
  pageBg: string;
  cardBg: string;
  accent: string;
  swatchStyle: string;
}

export const THEMES: ThemeConfig[] = [
  {
    id: 'default',
    name: 'Warm Daylight',
    subtitle: 'Clean neutral surfaces',
    locked: false,
    pageBg: '#F4F1EC',
    cardBg: '#FFFFFF',
    accent: '#4A55FF',
    swatchStyle: 'linear-gradient(135deg, #F4F1EC 0%, #E5E7FF 100%)',
  },
  {
    id: 'sunset',
    name: 'Sunset',
    subtitle: 'Warm amber to coral glow',
    locked: true,
    pageBg: '#FBF3EC',
    cardBg: '#FFFFFF',
    accent: '#F26A4B',
    swatchStyle: 'linear-gradient(135deg, #F7B733 0%, #FC4A1A 100%)',
  },
  {
    id: 'lilac',
    name: 'Lilac night',
    subtitle: 'Soft violet & indigo',
    locked: true,
    pageBg: '#F2F0FF',
    cardBg: '#FFFFFF',
    accent: '#5B4CFF',
    swatchStyle: 'linear-gradient(135deg, #8E9EFF 0%, #4A3AFF 100%)',
  },
];

export const INITIAL_PROFILE = {
  name: 'Aanya',
  age: 27,
  bio: 'Always down for a long walk and a longer coffee.',
  interests: ['Indie films', 'Running', 'Specialty coffee'],
  invitesJoined: 1,
  invitesTarget: 3,
};

export interface SettingsState {
  ghostMode: boolean;
  simulateLocationDenied: boolean;
  newCrossings: boolean;
  connectionRequests: boolean;
  messages: boolean;
  inviteUpdates: boolean;
}

export const INITIAL_SETTINGS: SettingsState = {
  ghostMode: false,
  simulateLocationDenied: false,
  newCrossings: true,
  connectionRequests: true,
  messages: true,
  inviteUpdates: true,
};
