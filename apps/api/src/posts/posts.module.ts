import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { PostsService } from './posts.service';
import { PostsController } from './posts.controller';
import { SchedulerService } from './scheduler/scheduler.service';
import { PublisherService } from './publisher/publisher.service';
import { ChannelsModule } from '../channels/channels.module';

@Module({
  imports: [ScheduleModule.forRoot(), ChannelsModule],
  providers: [PostsService, SchedulerService, PublisherService],
  controllers: [PostsController],
})
export class PostsModule {}
