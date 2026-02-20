import { StatsCards } from '@/components/dashboard/stats-cards';
import { AnalyticsChart } from '@/components/dashboard/analytics-chart';
import { PlatformBreakdown } from '@/components/dashboard/platform-breakdown';
import { RecentPosts } from '@/components/dashboard/recent-posts';

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Welcome back, Demo User 👋</h1>
        <p className="mt-1 text-sm text-gray-500">Here&apos;s what&apos;s happening with your content</p>
      </div>
      <StatsCards />
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <div className="lg:col-span-3">
          <AnalyticsChart />
        </div>
        <div className="lg:col-span-2">
          <PlatformBreakdown />
        </div>
      </div>
      <RecentPosts />
    </div>
  );
}
