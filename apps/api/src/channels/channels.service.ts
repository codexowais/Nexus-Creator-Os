import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { InstagramService } from './platforms/instagram.service';
import { YoutubeService } from './platforms/youtube.service';
import { LinkedinService } from './platforms/linkedin.service';
import { ConnectChannelDto } from './dto/connect-channel.dto';
import { Platform } from '@prisma/client';

@Injectable()
export class ChannelsService {
  constructor(
    private prisma: PrismaService,
    private instagram: InstagramService,
    private youtube: YoutubeService,
    private linkedin: LinkedinService,
  ) {}

  private getPlatformService(platform: Platform) {
    switch (platform) {
      case Platform.INSTAGRAM: return this.instagram;
      case Platform.YOUTUBE: return this.youtube;
      case Platform.LINKEDIN: return this.linkedin;
    }
  }

  async connect(dto: ConnectChannelDto) {
    const svc = this.getPlatformService(dto.platform);
    const profile = await svc.getProfile(dto.accessToken);

    return this.prisma.channel.upsert({
      where: {
        platform_platformAccountId_workspaceId: {
          platform: dto.platform,
          platformAccountId: profile.id,
          workspaceId: dto.workspaceId,
        },
      },
      update: { accessToken: dto.accessToken, isActive: true, needsReauth: false, name: profile.name },
      create: {
        platform: dto.platform,
        platformAccountId: profile.id,
        name: profile.name,
        handle: profile.handle,
        avatarUrl: profile.avatarUrl,
        accessToken: dto.accessToken,
        scopes: [],
        workspaceId: dto.workspaceId,
      },
    });
  }

  async findByWorkspace(workspaceId: string) {
    return this.prisma.channel.findMany({
      where: { workspaceId },
      orderBy: { createdAt: 'desc' },
    });
  }

  async disconnect(id: string, workspaceId: string) {
    const channel = await this.prisma.channel.findFirst({ where: { id, workspaceId } });
    if (!channel) throw new NotFoundException('Channel not found');
    return this.prisma.channel.update({ where: { id }, data: { isActive: false } });
  }

  async refreshToken(id: string, workspaceId: string) {
    const channel = await this.prisma.channel.findFirst({ where: { id, workspaceId } });
    if (!channel) throw new NotFoundException('Channel not found');
    return this.prisma.channel.update({ where: { id }, data: { needsReauth: false } });
  }
}
