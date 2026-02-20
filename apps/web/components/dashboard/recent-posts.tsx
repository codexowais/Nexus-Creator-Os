import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const posts = [
  { title: '10 Tips for Better Reels', platform: 'Instagram', status: 'PUBLISHED', engagement: '8.9%', date: 'Nov 1' },
  { title: 'Full Tutorial: Editing Workflow', platform: 'YouTube', status: 'PUBLISHED', engagement: '12.3%', date: 'Nov 3' },
  { title: 'Thoughts on Creator Economy', platform: 'LinkedIn', status: 'SCHEDULED', engagement: '—', date: 'Nov 10' },
  { title: 'Behind the Scenes: My Setup', platform: 'Instagram', status: 'DRAFT', engagement: '—', date: 'Nov 12' },
];

const platformColors: Record<string, string> = {
  Instagram: 'bg-pink-100 text-pink-700',
  YouTube: 'bg-red-100 text-red-700',
  LinkedIn: 'bg-blue-100 text-blue-700',
};

const statusColors: Record<string, 'default' | 'success' | 'warning' | 'secondary'> = {
  PUBLISHED: 'success',
  SCHEDULED: 'warning',
  DRAFT: 'secondary',
};

export function RecentPosts() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base font-semibold">Recent Posts</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b text-left text-xs font-medium text-gray-500">
                <th className="pb-3 pr-4">Title</th>
                <th className="pb-3 pr-4">Platform</th>
                <th className="pb-3 pr-4">Status</th>
                <th className="pb-3 pr-4">Engagement</th>
                <th className="pb-3">Date</th>
              </tr>
            </thead>
            <tbody>
              {posts.map((post) => (
                <tr key={post.title} className="border-b last:border-0">
                  <td className="py-3 pr-4 font-medium text-gray-900">{post.title}</td>
                  <td className="py-3 pr-4">
                    <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${platformColors[post.platform]}`}>
                      {post.platform}
                    </span>
                  </td>
                  <td className="py-3 pr-4">
                    <Badge variant={statusColors[post.status] ?? 'default'} className="text-xs">
                      {post.status}
                    </Badge>
                  </td>
                  <td className="py-3 pr-4 text-gray-600">{post.engagement}</td>
                  <td className="py-3 text-gray-500">{post.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  );
}
