import { Controller, Get, Post, Delete, Param, Query, UseGuards, Headers, UseInterceptors, UploadedFile, Body } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { AssetsService } from './assets.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { AssetType } from '@prisma/client';

@Controller('assets')
@UseGuards(JwtAuthGuard)
export class AssetsController {
  constructor(private assetsService: AssetsService) {}

  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  upload(
    @UploadedFile() file: Express.Multer.File,
    @Body('workspaceId') workspaceId: string,
    @Body('tags') tags?: string,
  ) {
    const parsedTags = tags ? tags.split(',').map((t) => t.trim()) : [];
    return this.assetsService.upload(workspaceId, file, parsedTags);
  }

  @Get()
  findAll(
    @Headers('x-workspace-id') workspaceId: string,
    @Query('type') type?: AssetType,
    @Query('page') page?: string,
    @Query('pageSize') pageSize?: string,
  ) {
    return this.assetsService.findAll(
      workspaceId,
      type,
      page ? parseInt(page) : 1,
      pageSize ? parseInt(pageSize) : 20,
    );
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Headers('x-workspace-id') workspaceId: string) {
    return this.assetsService.findById(id, workspaceId);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Headers('x-workspace-id') workspaceId: string) {
    return this.assetsService.delete(id, workspaceId);
  }
}
