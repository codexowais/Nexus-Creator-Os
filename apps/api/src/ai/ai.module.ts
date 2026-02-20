import { Module } from '@nestjs/common';
import { AiService } from './ai.service';
import { AiController } from './ai.controller';
import { OpenAiProvider } from './providers/openai.provider';

@Module({
  providers: [AiService, OpenAiProvider],
  controllers: [AiController],
})
export class AiModule {}
