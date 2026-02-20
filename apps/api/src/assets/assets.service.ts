import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { AssetType } from '@prisma/client';

@Injectable()
export class AssetsService {
  constructor(private prisma: PrismaService) {}

  async upload(
    workspaceId: string,
    file: Express.Multer.File,
    tags: string[] = [],
  ) {
    const type = this.detectAssetType(file.mimetype);
    const mockUrl = `/uploads/${Date.now()}_${file.originalname}`;

    return this.prisma.asset.create({
      data: {
        fileName: file.originalname,
        mimeType: file.mimetype,
        size: file.size,
        type,
        url: mockUrl,
        tags,
        workspaceId,
      },
    });
  }

  async findAll(workspaceId: string, type?: AssetType, page = 1, pageSize = 20) {
    const [assets, total] = await Promise.all([
      this.prisma.asset.findMany({
        where: { workspaceId, ...(type ? { type } : {}) },
        orderBy: { createdAt: 'desc' },
        skip: (page - 1) * pageSize,
        take: pageSize,
      }),
      this.prisma.asset.count({ where: { workspaceId, ...(type ? { type } : {}) } }),
    ]);

    return { data: assets, total, page, pageSize, totalPages: Math.ceil(total / pageSize) };
  }

  async findById(id: string, workspaceId: string) {
    const asset = await this.prisma.asset.findFirst({ where: { id, workspaceId } });
    if (!asset) throw new NotFoundException('Asset not found');
    return asset;
  }

  async delete(id: string, workspaceId: string) {
    await this.findById(id, workspaceId);
    return this.prisma.asset.delete({ where: { id } });
  }

  private detectAssetType(mimeType: string): AssetType {
    if (mimeType.startsWith('image/')) return AssetType.IMAGE;
    if (mimeType.startsWith('video/')) return AssetType.VIDEO;
    if (mimeType.startsWith('audio/')) return AssetType.AUDIO;
    return AssetType.DOCUMENT;
  }
}
