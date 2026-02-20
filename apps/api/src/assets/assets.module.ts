import { Module } from '@nestjs/common';
import { MulterModule } from '@nestjs/platform-express';
import { AssetsService } from './assets.service';
import { AssetsController } from './assets.controller';

@Module({
  imports: [MulterModule.register({ dest: './uploads', limits: { fileSize: 100 * 1024 * 1024 } })],
  providers: [AssetsService],
  controllers: [AssetsController],
})
export class AssetsModule {}
