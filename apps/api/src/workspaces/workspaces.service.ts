import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import { UpdateWorkspaceDto } from './dto/update-workspace.dto';
import { InviteMemberDto } from './dto/invite-member.dto';
import { Role } from '@prisma/client';

@Injectable()
export class WorkspacesService {
  constructor(private prisma: PrismaService) {}

  async create(userId: string, dto: CreateWorkspaceDto) {
    const slug = `${dto.name.toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '')}-${Date.now()}`;
    return this.prisma.workspace.create({
      data: {
        name: dto.name,
        slug,
        members: { create: { userId, role: 'OWNER' } },
      },
    });
  }

  async findUserWorkspaces(userId: string) {
    return this.prisma.workspace.findMany({
      where: { members: { some: { userId } } },
      include: { members: { where: { userId }, select: { role: true } } },
    });
  }

  async findById(id: string, userId: string) {
    const workspace = await this.prisma.workspace.findFirst({
      where: { id, members: { some: { userId } } },
      include: { members: { include: { user: { select: { id: true, email: true, name: true } } } } },
    });
    if (!workspace) throw new NotFoundException('Workspace not found');
    return workspace;
  }

  async update(id: string, userId: string, dto: UpdateWorkspaceDto) {
    await this.assertRole(id, userId, ['OWNER', 'ADMIN']);
    return this.prisma.workspace.update({ where: { id }, data: dto });
  }

  async inviteMember(workspaceId: string, userId: string, dto: InviteMemberDto) {
    await this.assertRole(workspaceId, userId, ['OWNER', 'ADMIN']);
    const invitee = await this.prisma.user.findUnique({ where: { email: dto.email } });
    if (!invitee) throw new NotFoundException('User not found');
    return this.prisma.workspaceMember.create({
      data: { workspaceId, userId: invitee.id, role: dto.role },
    });
  }

  async getMembers(workspaceId: string, userId: string) {
    await this.assertRole(workspaceId, userId, ['OWNER', 'ADMIN', 'EDITOR', 'VIEWER']);
    return this.prisma.workspaceMember.findMany({
      where: { workspaceId },
      include: { user: { select: { id: true, email: true, name: true, avatarUrl: true } } },
    });
  }

  async updateMemberRole(workspaceId: string, memberId: string, userId: string, role: Role) {
    await this.assertRole(workspaceId, userId, ['OWNER', 'ADMIN']);
    return this.prisma.workspaceMember.update({ where: { id: memberId }, data: { role } });
  }

  async removeMember(workspaceId: string, memberId: string, userId: string) {
    await this.assertRole(workspaceId, userId, ['OWNER', 'ADMIN']);
    return this.prisma.workspaceMember.delete({ where: { id: memberId } });
  }

  private async assertRole(workspaceId: string, userId: string, roles: string[]) {
    const member = await this.prisma.workspaceMember.findUnique({
      where: { userId_workspaceId: { userId, workspaceId } },
    });
    if (!member || !roles.includes(member.role)) {
      throw new ForbiddenException('Insufficient permissions');
    }
  }
}
