import { Module } from '@nestjs/common';
import { ChannelsService } from './channels.service';
import { ChannelsController } from './channels.controller';
import { InstagramService } from './platforms/instagram.service';
import { YoutubeService } from './platforms/youtube.service';
import { LinkedinService } from './platforms/linkedin.service';

@Module({
  providers: [ChannelsService, InstagramService, YoutubeService, LinkedinService],
  controllers: [ChannelsController],
  exports: [ChannelsService, InstagramService, YoutubeService, LinkedinService],
})
export class ChannelsModule {}
