'use client';
import { CheckCircle, Link, RefreshCw, Unlink, Instagram, Youtube, Linkedin } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';

const channels = [
  {
    id: '1',
    platform: 'Instagram',
    icon: Instagram,
    color: 'text-pink-500',
    bgColor: 'bg-pink-50',
    borderColor: 'border-pink-200',
    name: '@creativestudio',
    handle: '@creativestudio',
    followers: '15.4K',
    connected: true,
    lastSynced: '2 hours ago',
  },
  {
    id: '2',
    platform: 'YouTube',
    icon: Youtube,
    color: 'text-red-500',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-200',
    name: 'Creative Studio',
    handle: '@creativestudio',
    followers: '8.3K',
    connected: true,
    lastSynced: '1 hour ago',
  },
  {
    id: '3',
    platform: 'LinkedIn',
    icon: Linkedin,
    color: 'text-blue-600',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-200',
    name: '',
    handle: '',
    followers: '',
    connected: false,
    lastSynced: '',
  },
];

export default function ChannelsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Connected Platforms</h1>
      <p className="text-sm text-gray-500">Manage your social media accounts and permissions</p>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {channels.map((channel) => {
          const Icon = channel.icon;
          return (
            <Card key={channel.id} className={`${channel.connected ? '' : 'border-dashed opacity-80'}`}>
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className={`rounded-xl p-3 ${channel.bgColor}`}>
                    <Icon className={`h-6 w-6 ${channel.color}`} />
                  </div>
                  {channel.connected && (
                    <Badge variant="success" className="flex items-center gap-1 text-xs">
                      <CheckCircle className="h-3 w-3" />
                      Connected
                    </Badge>
                  )}
                </div>

                {channel.connected ? (
                  <div className="mt-4">
                    <div className="flex items-center gap-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className={`${channel.bgColor} ${channel.color} text-sm font-bold`}>
                          {channel.platform[0]}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-semibold text-gray-900">{channel.name}</p>
                        <p className="text-xs text-gray-500">{channel.handle}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-sm">
                      <div>
                        <p className="font-semibold text-gray-900">{channel.followers}</p>
                        <p className="text-xs text-gray-500">Followers</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500">Last synced</p>
                        <p className="text-xs font-medium text-gray-700">{channel.lastSynced}</p>
                      </div>
                    </div>
                    <div className="mt-4 flex gap-2">
                      <Button variant="outline" size="sm" className="flex-1 gap-1">
                        <RefreshCw className="h-3 w-3" />
                        Sync
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 gap-1 text-red-600 hover:text-red-700">
                        <Unlink className="h-3 w-3" />
                        Disconnect
                      </Button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-4">
                    <p className="font-semibold text-gray-800">{channel.platform}</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Connect your {channel.platform} account to start publishing
                    </p>
                    <Button className={`mt-4 w-full gap-2 ${channel.bgColor} ${channel.color} border ${channel.borderColor} hover:opacity-90`} variant="outline">
                      <Link className="h-4 w-4" />
                      Connect {channel.platform}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
