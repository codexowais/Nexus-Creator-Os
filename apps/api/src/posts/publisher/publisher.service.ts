import { Injectable, Logger } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service';
import { InstagramService } from '../../channels/platforms/instagram.service';
import { YoutubeService } from '../../channels/platforms/youtube.service';
import { LinkedinService } from '../../channels/platforms/linkedin.service';
import { Platform, PostStatus } from '@prisma/client';

@Injectable()
export class PublisherService {
  private readonly logger = new Logger(PublisherService.name);

  constructor(
    private prisma: PrismaService,
    private instagram: InstagramService,
    private youtube: YoutubeService,
    private linkedin: LinkedinService,
  ) {}

  async publishPost(postId: string) {
    const post = await this.prisma.post.findUnique({
      where: { id: postId },
      include: { channels: { include: { channel: true } } },
    });

    if (!post) {
      this.logger.warn(`Post ${postId} not found`);
      return;
    }

    await this.prisma.post.update({ where: { id: postId }, data: { status: PostStatus.PUBLISHING } });

    for (const postChannel of post.channels) {
      try {
        const svc = this.getPlatformService(postChannel.channel.platform);
        const result = await svc.publishPost(postChannel.channel.accessToken, post.content as Record<string, unknown>);
        await this.prisma.postChannel.update({
          where: { id: postChannel.id },
          data: {
            status: PostStatus.PUBLISHED,
            platformPostId: result.platformPostId,
            publishedAt: new Date(),
          },
        });
      } catch (err) {
        this.logger.error(`Failed to publish to ${postChannel.channel.platform}:`, err);
        await this.prisma.postChannel.update({
          where: { id: postChannel.id },
          data: { status: PostStatus.FAILED, errorMessage: err instanceof Error ? err.message : String(err) },
        });
      }
    }

    await this.prisma.post.update({
      where: { id: postId },
      data: { status: PostStatus.PUBLISHED, publishedAt: new Date() },
    });
  }

  private getPlatformService(platform: Platform) {
    switch (platform) {
      case Platform.INSTAGRAM: return this.instagram;
      case Platform.YOUTUBE: return this.youtube;
      case Platform.LINKEDIN: return this.linkedin;
    }
  }
}
