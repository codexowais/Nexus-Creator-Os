import { Injectable } from '@nestjs/common';
import { PlatformService, PlatformProfile, PublishResult, PlatformMetrics } from './platform.interface';

@Injectable()
export class InstagramService implements PlatformService {
  async getProfile(_accessToken: string): Promise<PlatformProfile> {
    return {
      id: 'ig_mock_123',
      name: 'Demo Instagram',
      handle: '@demo.instagram',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=instagram',
      followerCount: 15420,
    };
  }

  async publishPost(_accessToken: string, content: Record<string, unknown>): Promise<PublishResult> {
    console.log('Publishing to Instagram (mock):', content);
    return { platformPostId: `ig_${Date.now()}`, url: 'https://instagram.com/p/mock' };
  }

  async getMetrics(_accessToken: string, _postId: string): Promise<PlatformMetrics> {
    return { reach: 1200, impressions: 1800, likes: 234, comments: 18, shares: 45 };
  }
}
