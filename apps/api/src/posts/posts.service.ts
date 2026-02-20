import { Injectable, NotFoundException } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { SchedulePostDto } from './dto/schedule-post.dto';
import { PublisherService } from './publisher/publisher.service';
import { PostStatus } from '@prisma/client';

@Injectable()
export class PostsService {
  constructor(
    private prisma: PrismaService,
    private publisher: PublisherService,
  ) {}

  async create(dto: CreatePostDto) {
    return this.prisma.post.create({
      data: {
        content: dto.content as Prisma.InputJsonValue,
        workspaceId: dto.workspaceId,
        channels: dto.channelIds
          ? { create: dto.channelIds.map((channelId) => ({ channelId })) }
          : undefined,
      },
      include: { channels: true },
    });
  }

  async findAll(workspaceId: string, status?: PostStatus) {
    return this.prisma.post.findMany({
      where: { workspaceId, ...(status ? { status } : {}) },
      include: { channels: { include: { channel: true } } },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findById(id: string, workspaceId: string) {
    const post = await this.prisma.post.findFirst({
      where: { id, workspaceId },
      include: { channels: { include: { channel: true } }, postAssets: { include: { asset: true } } },
    });
    if (!post) throw new NotFoundException('Post not found');
    return post;
  }

  async update(id: string, workspaceId: string, dto: UpdatePostDto) {
    await this.findById(id, workspaceId);
    return this.prisma.post.update({ where: { id }, data: { ...dto, content: dto.content as Prisma.InputJsonValue | undefined } });
  }

  async delete(id: string, workspaceId: string) {
    await this.findById(id, workspaceId);
    return this.prisma.post.delete({ where: { id } });
  }

  async schedule(id: string, workspaceId: string, dto: SchedulePostDto) {
    await this.findById(id, workspaceId);
    return this.prisma.post.update({
      where: { id },
      data: { scheduledAt: new Date(dto.scheduledAt), status: PostStatus.SCHEDULED },
    });
  }

  async publish(id: string, workspaceId: string) {
    await this.findById(id, workspaceId);
    await this.publisher.publishPost(id);
    return this.findById(id, workspaceId);
  }
}
