'use client';
import { useState } from 'react';
import { ChevronLeft, ChevronRight, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';

const MONTHS = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const DAYS = ['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];

const mockPosts: Record<number, { title: string; platform: string; status: string }[]> = {
  5: [{ title: 'Reel: Morning Routine', platform: 'INSTAGRAM', status: 'PUBLISHED' }],
  8: [{ title: 'YouTube Tutorial', platform: 'YOUTUBE', status: 'PUBLISHED' }],
  12: [{ title: 'LinkedIn Article', platform: 'LINKEDIN', status: 'SCHEDULED' }],
  15: [{ title: 'Product Review', platform: 'INSTAGRAM', status: 'SCHEDULED' }],
  18: [{ title: 'Tech Tips Video', platform: 'YOUTUBE', status: 'DRAFT' }],
  20: [{ title: 'Team Announcement', platform: 'LINKEDIN', status: 'DRAFT' }],
};

const platformColors: Record<string, string> = {
  INSTAGRAM: 'bg-pink-100 text-pink-700',
  YOUTUBE: 'bg-red-100 text-red-700',
  LINKEDIN: 'bg-blue-100 text-blue-700',
};

export default function CalendarPage() {
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(today);

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const days = Array.from({ length: firstDay + daysInMonth }, (_, i) =>
    i < firstDay ? null : i - firstDay + 1,
  );

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Content Calendar</h1>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          New Post
        </Button>
      </div>

      <div className="rounded-xl border bg-white shadow-sm">
        <div className="flex items-center justify-between border-b px-6 py-4">
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setCurrentDate(new Date(year, month - 1, 1))}>
              <ChevronLeft className="h-4 w-4" />
            </Button>
            <h2 className="text-lg font-semibold">
              {MONTHS[month]} {year}
            </h2>
            <Button variant="ghost" size="icon" onClick={() => setCurrentDate(new Date(year, month + 1, 1))}>
              <ChevronRight className="h-4 w-4" />
            </Button>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-pink-400"></span>Instagram</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-red-400"></span>YouTube</span>
            <span className="flex items-center gap-1"><span className="h-2 w-2 rounded-full bg-blue-400"></span>LinkedIn</span>
          </div>
        </div>

        <div className="grid grid-cols-7">
          {DAYS.map((d) => (
            <div key={d} className="border-b py-2 text-center text-xs font-medium text-gray-500">
              {d}
            </div>
          ))}
          {days.map((day, i) => (
            <div
              key={i}
              className={cn(
                'min-h-[100px] border-b border-r p-2 text-sm',
                !day && 'bg-gray-50',
                day === today.getDate() && month === today.getMonth() && year === today.getFullYear()
                  ? 'bg-blue-50'
                  : '',
              )}
            >
              {day && (
                <>
                  <span className={cn(
                    'flex h-6 w-6 items-center justify-center rounded-full text-xs font-medium',
                    day === today.getDate() && month === today.getMonth() && year === today.getFullYear()
                      ? 'bg-blue-500 text-white'
                      : 'text-gray-700',
                  )}>
                    {day}
                  </span>
                  <div className="mt-1 space-y-1">
                    {(mockPosts[day] ?? []).map((post, j) => (
                      <div key={j} className={`truncate rounded px-1 py-0.5 text-xs ${platformColors[post.platform]}`}>
                        {post.title}
                      </div>
                    ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
