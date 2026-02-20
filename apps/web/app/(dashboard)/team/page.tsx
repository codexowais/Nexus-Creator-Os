'use client';
import { useState } from 'react';
import { UserPlus, Trash2, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

const members = [
  { id: '1', name: 'Alex Johnson', email: 'alex@example.com', role: 'OWNER', joinedAt: 'Jan 1, 2024', initials: 'AJ', color: 'bg-blue-100 text-blue-700' },
  { id: '2', name: 'Sarah Chen', email: 'sarah@example.com', role: 'ADMIN', joinedAt: 'Feb 15, 2024', initials: 'SC', color: 'bg-purple-100 text-purple-700' },
  { id: '3', name: 'Marcus Thompson', email: 'marcus@example.com', role: 'EDITOR', joinedAt: 'Mar 22, 2024', initials: 'MT', color: 'bg-green-100 text-green-700' },
  { id: '4', name: 'Priya Sharma', email: 'priya@example.com', role: 'VIEWER', joinedAt: 'Apr 10, 2024', initials: 'PS', color: 'bg-orange-100 text-orange-700' },
];

const roleBadge: Record<string, 'default' | 'secondary' | 'warning' | 'success'> = {
  OWNER: 'default',
  ADMIN: 'warning',
  EDITOR: 'success',
  VIEWER: 'secondary',
};

export default function TeamPage() {
  const [open, setOpen] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Team</h1>
        <Dialog open={open} onOpenChange={setOpen}>
          <DialogTrigger asChild>
            <Button className="gap-2">
              <UserPlus className="h-4 w-4" />
              Invite Member
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Invite Team Member</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-2">
              <div>
                <Label htmlFor="invite-email">Email Address</Label>
                <Input id="invite-email" type="email" placeholder="colleague@example.com" className="mt-1" />
              </div>
              <div>
                <Label>Role</Label>
                <Select>
                  <SelectTrigger className="mt-1">
                    <SelectValue placeholder="Select role..." />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ADMIN">Admin</SelectItem>
                    <SelectItem value="EDITOR">Editor</SelectItem>
                    <SelectItem value="VIEWER">Viewer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button className="w-full gap-2">
                <Mail className="h-4 w-4" />
                Send Invitation
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">Members ({members.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {members.map((member) => (
              <div key={member.id} className="flex items-center justify-between py-2">
                <div className="flex items-center gap-3">
                  <Avatar>
                    <AvatarFallback className={`text-sm font-semibold ${member.color}`}>
                      {member.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium text-gray-900">{member.name}</p>
                    <p className="text-xs text-gray-500">{member.email}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <Badge variant={roleBadge[member.role] ?? 'default'}>{member.role}</Badge>
                  <span className="hidden text-xs text-gray-400 sm:block">{member.joinedAt}</span>
                  {member.role !== 'OWNER' && (
                    <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-red-600">
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="text-base font-semibold">Pending Invitations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between rounded-lg bg-gray-50 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gray-200">
                <Mail className="h-4 w-4 text-gray-500" />
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700">taylor@example.com</p>
                <p className="text-xs text-gray-400">Invited as Editor · 2 days ago</p>
              </div>
            </div>
            <Badge variant="warning">Pending</Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
