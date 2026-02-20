'use client';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import { Eye, BarChart2, Play, TrendingUp, Users } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { formatNumber } from '@/lib/utils';

const timeseriesData = Array.from({ length: 30 }, (_, i) => {
  const date = new Date();
  date.setDate(date.getDate() - (29 - i));
  return {
    date: date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    instagram: Math.floor(Math.random() * 5000) + 1000,
    youtube: Math.floor(Math.random() * 8000) + 2000,
    linkedin: Math.floor(Math.random() * 3000) + 500,
  };
});

const ageData = [
  { group: '18-24', percentage: 32 },
  { group: '25-34', percentage: 41 },
  { group: '35-44', percentage: 18 },
  { group: '45-54', percentage: 6 },
  { group: '55+', percentage: 3 },
];

const topPosts = [
  { title: '10 Tips for Better Reels', platform: 'INSTAGRAM', reach: 12400, engagementRate: 8.9 },
  { title: 'Full Tutorial: Editing Workflow', platform: 'YOUTUBE', reach: 34200, engagementRate: 12.3 },
  { title: 'Thoughts on Creator Economy', platform: 'LINKEDIN', reach: 5600, engagementRate: 6.7 },
];

const kpis = [
  { label: 'Total Reach', value: 42580, icon: Eye, change: 12.3 },
  { label: 'Impressions', value: 98340, icon: BarChart2, change: 8.7 },
  { label: 'Video Views', value: 24560, icon: Play, change: 18.2 },
  { label: 'Engagement Rate', value: 8.9, icon: TrendingUp, change: 2.1, suffix: '%' },
  { label: 'Follower Growth', value: 1243, icon: Users, change: 5.4 },
];

const platformColors: Record<string, string> = {
  INSTAGRAM: 'bg-pink-100 text-pink-700',
  YOUTUBE: 'bg-red-100 text-red-700',
  LINKEDIN: 'bg-blue-100 text-blue-700',
};

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Analytics</h1>
        <p className="text-xs text-gray-400">Data as of {new Date().toLocaleDateString()}</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <Card key={kpi.label}>
              <CardContent className="p-4">
                <div className="flex items-center justify-between">
                  <Icon className="h-4 w-4 text-blue-500" />
                  <span className="text-xs text-green-600 font-medium">+{kpi.change}%</span>
                </div>
                <p className="mt-3 text-xl font-bold text-gray-900">
                  {kpi.suffix ? `${kpi.value}${kpi.suffix}` : formatNumber(kpi.value)}
                </p>
                <p className="text-xs text-gray-500">{kpi.label}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Time Series Chart */}
      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">Reach by Platform (30 Days)</CardTitle>
        </CardHeader>
        <CardContent>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={timeseriesData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="date" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} interval={4} />
              <YAxis tick={{ fontSize: 10 }} tickLine={false} axisLine={false} tickFormatter={(v: number) => `${(v/1000).toFixed(1)}k`} />
              <Tooltip contentStyle={{ borderRadius: '8px', fontSize: '12px' }} />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Line type="monotone" dataKey="instagram" stroke="#E1306C" strokeWidth={2} dot={false} name="Instagram" />
              <Line type="monotone" dataKey="youtube" stroke="#FF0000" strokeWidth={2} dot={false} name="YouTube" />
              <Line type="monotone" dataKey="linkedin" stroke="#0077B5" strokeWidth={2} dot={false} name="LinkedIn" />
            </LineChart>
          </ResponsiveContainer>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Top Posts */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Top Performing Posts</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topPosts.map((post) => (
                <div key={post.title} className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium text-gray-800">{post.title}</p>
                    <span className={`mt-1 inline-block rounded-full px-2 py-0.5 text-xs ${platformColors[post.platform]}`}>
                      {post.platform}
                    </span>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">{formatNumber(post.reach)}</p>
                    <p className="text-xs text-gray-500">{post.engagementRate}% ER</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Age Demographics */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base font-semibold">Audience Demographics</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={ageData} layout="vertical" margin={{ top: 0, right: 10, left: 10, bottom: 0 }}>
                <XAxis type="number" tick={{ fontSize: 10 }} tickLine={false} axisLine={false} domain={[0, 50]} tickFormatter={(v: number) => `${v}%`} />
                <YAxis type="category" dataKey="group" tick={{ fontSize: 11 }} tickLine={false} axisLine={false} width={40} />
                <Tooltip formatter={(v: number) => `${v}%`} contentStyle={{ borderRadius: '8px', fontSize: '12px' }} />
                <Bar dataKey="percentage" fill="#3b82f6" radius={[0, 4, 4, 0]} name="Share" />
              </BarChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-1">
              {[
                { country: 'United States', pct: 45 },
                { country: 'United Kingdom', pct: 12 },
                { country: 'Canada', pct: 8 },
              ].map((c) => (
                <div key={c.country} className="flex items-center justify-between text-xs">
                  <span className="text-gray-600">{c.country}</span>
                  <Badge variant="secondary">{c.pct}%</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
