import { Controller, Get, Post, Patch, Delete, Body, Param, Query, UseGuards, Headers } from '@nestjs/common';
import { PostsService } from './posts.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { CreatePostDto } from './dto/create-post.dto';
import { UpdatePostDto } from './dto/update-post.dto';
import { SchedulePostDto } from './dto/schedule-post.dto';
import { PostStatus } from '@prisma/client';

@Controller('posts')
@UseGuards(JwtAuthGuard)
export class PostsController {
  constructor(private postsService: PostsService) {}

  @Post()
  create(@Body() dto: CreatePostDto) {
    return this.postsService.create(dto);
  }

  @Get()
  findAll(
    @Headers('x-workspace-id') workspaceId: string,
    @Query('status') status?: PostStatus,
  ) {
    return this.postsService.findAll(workspaceId, status);
  }

  @Get(':id')
  findOne(@Param('id') id: string, @Headers('x-workspace-id') workspaceId: string) {
    return this.postsService.findById(id, workspaceId);
  }

  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() dto: UpdatePostDto,
    @Headers('x-workspace-id') workspaceId: string,
  ) {
    return this.postsService.update(id, workspaceId, dto);
  }

  @Delete(':id')
  remove(@Param('id') id: string, @Headers('x-workspace-id') workspaceId: string) {
    return this.postsService.delete(id, workspaceId);
  }

  @Post(':id/schedule')
  schedule(
    @Param('id') id: string,
    @Body() dto: SchedulePostDto,
    @Headers('x-workspace-id') workspaceId: string,
  ) {
    return this.postsService.schedule(id, workspaceId, dto);
  }

  @Post(':id/publish')
  publish(@Param('id') id: string, @Headers('x-workspace-id') workspaceId: string) {
    return this.postsService.publish(id, workspaceId);
  }
}
