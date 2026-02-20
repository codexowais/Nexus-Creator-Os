import { Injectable } from '@nestjs/common';
import { PlatformService, PlatformProfile, PublishResult, PlatformMetrics } from './platform.interface';

@Injectable()
export class LinkedinService implements PlatformService {
  async getProfile(_accessToken: string): Promise<PlatformProfile> {
    return {
      id: 'li_mock_789',
      name: 'Demo LinkedIn',
      handle: 'demo-linkedin',
      avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=linkedin',
      followerCount: 4210,
    };
  }

  async publishPost(_accessToken: string, content: Record<string, unknown>): Promise<PublishResult> {
    console.log('Publishing to LinkedIn (mock):', content);
    return { platformPostId: `li_${Date.now()}`, url: 'https://linkedin.com/posts/mock' };
  }

  async getMetrics(_accessToken: string, _postId: string): Promise<PlatformMetrics> {
    return { reach: 890, impressions: 1240, likes: 78, comments: 34, shares: 56 };
  }
}
