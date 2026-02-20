'use client';
import { useState } from 'react';
import { Upload, Search, Image, Video, Music, FileText, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent } from '@/components/ui/card';
import { formatBytes } from '@/lib/utils';

const mockAssets = [
  { id: '1', fileName: 'hero-banner.png', type: 'IMAGE', size: 2457600, mimeType: 'image/png', createdAt: '2024-11-01' },
  { id: '2', fileName: 'tutorial-clip.mp4', type: 'VIDEO', size: 45678901, mimeType: 'video/mp4', createdAt: '2024-11-03' },
  { id: '3', fileName: 'background-music.mp3', type: 'AUDIO', size: 5678901, mimeType: 'audio/mp3', createdAt: '2024-11-04' },
  { id: '4', fileName: 'product-shot.jpg', type: 'IMAGE', size: 1234567, mimeType: 'image/jpeg', createdAt: '2024-11-05' },
  { id: '5', fileName: 'brand-guide.pdf', type: 'DOCUMENT', size: 987654, mimeType: 'application/pdf', createdAt: '2024-11-06' },
  { id: '6', fileName: 'promo-reel.mp4', type: 'VIDEO', size: 78901234, mimeType: 'video/mp4', createdAt: '2024-11-07' },
];

const typeIcon: Record<string, React.ComponentType<{ className?: string }>> = {
  IMAGE: Image,
  VIDEO: Video,
  AUDIO: Music,
  DOCUMENT: FileText,
};

const typeBg: Record<string, string> = {
  IMAGE: 'bg-blue-100',
  VIDEO: 'bg-purple-100',
  AUDIO: 'bg-green-100',
  DOCUMENT: 'bg-orange-100',
};

const typeColor: Record<string, string> = {
  IMAGE: 'text-blue-600',
  VIDEO: 'text-purple-600',
  AUDIO: 'text-green-600',
  DOCUMENT: 'text-orange-600',
};

type AssetFilter = 'ALL' | 'IMAGE' | 'VIDEO' | 'AUDIO' | 'DOCUMENT';

export default function AssetsPage() {
  const [filter, setFilter] = useState<AssetFilter>('ALL');
  const [search, setSearch] = useState('');

  const filtered = mockAssets.filter((a) => {
    if (filter !== 'ALL' && a.type !== filter) return false;
    if (search && !a.fileName.toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  const filters: { label: string; value: AssetFilter }[] = [
    { label: 'All', value: 'ALL' },
    { label: 'Images', value: 'IMAGE' },
    { label: 'Videos', value: 'VIDEO' },
    { label: 'Audio', value: 'AUDIO' },
    { label: 'Documents', value: 'DOCUMENT' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Media Assets</h1>
        <Button className="gap-2">
          <Plus className="h-4 w-4" />
          Upload
        </Button>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
          <Input
            placeholder="Search assets..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
        <div className="flex gap-2">
          {filters.map((f) => (
            <button
              key={f.value}
              onClick={() => setFilter(f.value)}
              className={`rounded-full px-3 py-1.5 text-sm transition-colors ${
                filter === f.value ? 'bg-blue-500 text-white' : 'bg-white border text-gray-600 hover:bg-gray-50'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-xl border-2 border-dashed border-gray-200 py-16">
          <Upload className="h-12 w-12 text-gray-300" />
          <p className="mt-3 text-sm font-medium text-gray-500">No assets found</p>
          <p className="text-xs text-gray-400">Upload files to get started</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
          {filtered.map((asset) => {
            const Icon = typeIcon[asset.type] ?? Image;
            return (
              <Card key={asset.id} className="overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                <div className={`flex h-32 items-center justify-center ${typeBg[asset.type]}`}>
                  <Icon className={`h-10 w-10 ${typeColor[asset.type]}`} />
                </div>
                <CardContent className="p-3">
                  <p className="truncate text-xs font-medium text-gray-800">{asset.fileName}</p>
                  <div className="mt-1 flex items-center justify-between">
                    <Badge variant="secondary" className="text-xs px-1.5">{asset.type}</Badge>
                    <span className="text-xs text-gray-400">{formatBytes(asset.size)}</span>
                  </div>
                  <p className="mt-1 text-xs text-gray-400">{asset.createdAt}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
