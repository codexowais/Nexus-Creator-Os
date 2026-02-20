import { Injectable } from '@nestjs/common';

@Injectable()
export class AnalyticsService {
  getDashboard(_workspaceId: string) {
    return {
      reach: 42_580,
      impressions: 98_340,
      engagement: 8_723,
      engagementRate: 8.9,
      followerGrowth: 1_243,
      postsPublished: 47,
      reachChange: 12.3,
      impressionsChange: 8.7,
      engagementChange: 15.2,
      followerGrowthChange: 5.4,
    };
  }

  getTimeseries(_workspaceId: string, _startDate?: string, _endDate?: string) {
    const data = Array.from({ length: 30 }, (_, i) => {
      const date = new Date();
      date.setDate(date.getDate() - (29 - i));
      return {
        date: date.toISOString().split('T')[0],
        instagram: Math.floor(Math.random() * 5000) + 1000,
        youtube: Math.floor(Math.random() * 8000) + 2000,
        linkedin: Math.floor(Math.random() * 3000) + 500,
        total: Math.floor(Math.random() * 16000) + 3500,
      };
    });
    return data;
  }

  getPostMetrics(_workspaceId: string) {
    return [
      { id: '1', title: '10 Tips for Better Reels', platform: 'INSTAGRAM', reach: 12400, engagement: 8.9, date: '2024-11-01' },
      { id: '2', title: 'Full Tutorial: Editing Workflow', platform: 'YOUTUBE', reach: 34200, engagement: 12.3, date: '2024-11-03' },
      { id: '3', title: 'Thoughts on Creator Economy', platform: 'LINKEDIN', reach: 5600, engagement: 6.7, date: '2024-11-05' },
    ];
  }

  getDemographics(_workspaceId: string) {
    return {
      ageGroups: [
        { group: '18-24', percentage: 32 },
        { group: '25-34', percentage: 41 },
        { group: '35-44', percentage: 18 },
        { group: '45-54', percentage: 6 },
        { group: '55+', percentage: 3 },
      ],
      topCountries: [
        { country: 'United States', percentage: 45 },
        { country: 'United Kingdom', percentage: 12 },
        { country: 'Canada', percentage: 8 },
        { country: 'Australia', percentage: 7 },
        { country: 'India', percentage: 6 },
      ],
    };
  }
}
