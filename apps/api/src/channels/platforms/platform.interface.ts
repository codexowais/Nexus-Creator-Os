export interface PlatformProfile {
  id: string;
  name: string;
  handle: string;
  avatarUrl: string;
  followerCount: number;
}

export interface PublishResult {
  platformPostId: string;
  url?: string;
}

export interface PlatformMetrics {
  reach: number;
  impressions: number;
  likes: number;
  comments: number;
  shares: number;
  views?: number;
}

export interface PlatformService {
  getProfile(accessToken: string): Promise<PlatformProfile>;
  publishPost(accessToken: string, content: Record<string, unknown>): Promise<PublishResult>;
  getMetrics(accessToken: string, postId: string): Promise<PlatformMetrics>;
}
