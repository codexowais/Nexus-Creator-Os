export type { Platform, PostStatus, AssetType, Role } from '@nexus/shared';

export interface User {
  id: string;
  email: string;
  name?: string | null;
  avatarUrl?: string | null;
  timezone: string;
}

export interface Workspace {
  id: string;
  name: string;
  slug: string;
  plan: string;
}

export interface Channel {
  id: string;
  platform: 'INSTAGRAM' | 'YOUTUBE' | 'LINKEDIN';
  name: string;
  handle?: string | null;
  avatarUrl?: string | null;
  isActive: boolean;
  needsReauth: boolean;
  createdAt: string;
}

export interface Post {
  id: string;
  status: 'DRAFT' | 'SCHEDULED' | 'PUBLISHING' | 'PUBLISHED' | 'FAILED';
  content: Record<string, unknown>;
  scheduledAt?: string | null;
  publishedAt?: string | null;
  createdAt: string;
  channels?: PostChannel[];
}

export interface PostChannel {
  id: string;
  channelId: string;
  status: string;
  channel?: Channel;
}

export interface Asset {
  id: string;
  fileName: string;
  mimeType: string;
  size: number;
  type: 'IMAGE' | 'VIDEO' | 'AUDIO' | 'DOCUMENT';
  url: string;
  thumbnailUrl?: string | null;
  tags: string[];
  createdAt: string;
}

export interface TeamMember {
  id: string;
  role: 'OWNER' | 'ADMIN' | 'EDITOR' | 'VIEWER';
  joinedAt: string;
  user: {
    id: string;
    email: string;
    name?: string | null;
    avatarUrl?: string | null;
  };
}

export interface AnalyticsDashboard {
  reach: number;
  impressions: number;
  engagement: number;
  engagementRate: number;
  followerGrowth: number;
  postsPublished: number;
  reachChange: number;
  impressionsChange: number;
  engagementChange: number;
  followerGrowthChange: number;
}

export interface TimeSeriesPoint {
  date: string;
  instagram?: number;
  youtube?: number;
  linkedin?: number;
  total?: number;
}
