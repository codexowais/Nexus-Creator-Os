import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import { OpenAiProvider } from './providers/openai.provider';
import { buildPrompt } from './templates/index';
import { GenerateDto } from './dto/generate.dto';

@Injectable()
export class AiService {
  constructor(
    private prisma: PrismaService,
    private openai: OpenAiProvider,
  ) {}

  async generate(dto: GenerateDto) {
    const start = Date.now();
    const prompt = buildPrompt(dto.templateName, dto.niche, dto.tone, dto.content);
    const result = await this.openai.generateContent(prompt, {});
    const latencyMs = Date.now() - start;

    await this.prisma.aiGeneration.create({
      data: {
        workspaceId: dto.workspaceId,
        postId: dto.postId ?? null,
        templateName: dto.templateName,
        inputParams: { niche: dto.niche, tone: dto.tone, content: dto.content ?? null },
        outputVariants: result.variants,
        tokensUsed: result.tokensUsed ? { total: result.tokensUsed } : Prisma.JsonNull,
        latencyMs,
        modelUsed: result.modelUsed,
      },
    });

    return {
      variants: result.variants,
      templateName: dto.templateName,
      tokensUsed: result.tokensUsed,
      modelUsed: result.modelUsed,
    };
  }
}
