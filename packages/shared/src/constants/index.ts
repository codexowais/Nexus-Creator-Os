export const PLATFORMS = ['INSTAGRAM', 'YOUTUBE', 'LINKEDIN'] as const;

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

export const POST_STATUS_COLORS = {
  DRAFT: 'gray',
  SCHEDULED: 'blue',
  PUBLISHING: 'yellow',
  PUBLISHED: 'green',
  FAILED: 'red',
} as const;

export const ROLES = ['OWNER', 'ADMIN', 'EDITOR', 'VIEWER'] as const;

export const DEFAULT_PAGE_SIZE = 20;
export const MAX_PAGE_SIZE = 100;

export const AI_TEMPLATES = ['caption', 'hashtag', 'repurpose', 'ab-variant'] as const;
export const AI_TONES = ['casual', 'professional', 'witty', 'inspirational'] as const;

export const ASSET_TYPES = ['IMAGE', 'VIDEO', 'AUDIO', 'DOCUMENT'] as const;

export const JWT_ACCESS_TOKEN_EXPIRY = '15m';
export const JWT_REFRESH_TOKEN_EXPIRY = '7d';

export const MAX_FILE_SIZE = 100 * 1024 * 1024; // 100MB
