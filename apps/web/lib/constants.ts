export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? 'http://localhost:3001/api';

export const PLATFORM_COLORS = {
  INSTAGRAM: '#E1306C',
  YOUTUBE: '#FF0000',
  LINKEDIN: '#0077B5',
} as const;

export const PLATFORM_LABELS = {
  INSTAGRAM: 'Instagram',
  YOUTUBE: 'YouTube',
  LINKEDIN: 'LinkedIn',
} as const;

export const NAV_ITEMS = [
  { href: '/', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/calendar', label: 'Calendar', icon: 'Calendar' },
  { href: '/composer', label: 'Composer', icon: 'PenSquare' },
  { href: '/assets', label: 'Assets', icon: 'Image' },
  { href: '/analytics', label: 'Analytics', icon: 'BarChart2' },
  { href: '/channels', label: 'Channels', icon: 'Share2' },
  { href: '/team', label: 'Team', icon: 'Users' },
  { href: '/settings', label: 'Settings', icon: 'Settings' },
] as const;
