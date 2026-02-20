import { Injectable } from '@nestjs/common';
import { PlatformService, PlatformProfile, PublishResult, PlatformMetrics } from './platform.interface';

@Injectable()
export class YoutubeService implements PlatformService {
  async getProfile(_accessToken: string): Promise<PlatformProfile> {
    return {
      id: 'yt_mock_456',
      name: 'Demo YouTube',
      handle: '@demoyoutube',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=youtube',
      followerCount: 8320,
    };
  }

  async publishPost(_accessToken: string, content: Record<string, unknown>): Promise<PublishResult> {
    console.log('Publishing to YouTube (mock):', content);
    return { platformPostId: `yt_${Date.now()}`, url: 'https://youtube.com/watch?v=mock' };
  }

  async getMetrics(_accessToken: string, _postId: string): Promise<PlatformMetrics> {
    return { reach: 3400, impressions: 5600, likes: 567, comments: 89, shares: 123, views: 4200 };
  }
}
