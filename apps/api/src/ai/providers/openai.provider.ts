import { Injectable, Logger } from '@nestjs/common';

interface GenerationResult {
  variants: string[];
  tokensUsed?: number;
  modelUsed: string;
}

@Injectable()
export class OpenAiProvider {
  private readonly logger = new Logger(OpenAiProvider.name);

  async generateContent(prompt: string, _params: Record<string, unknown>): Promise<GenerationResult> {
    if (!process.env.OPENAI_API_KEY) {
      this.logger.warn('No OpenAI API key, using mock');
      return this.mockGenerate(prompt);
    }

    try {
      const { default: OpenAI } = await import('openai');
      const client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

      const response = await client.chat.completions.create({
        model: process.env.OPENAI_MODEL ?? 'gpt-4o-mini',
        messages: [{ role: 'user', content: prompt }],
        n: 3,
      });

      return {
        variants: response.choices.map((c) => c.message.content ?? ''),
        tokensUsed: response.usage?.total_tokens,
        modelUsed: response.model,
      };
    } catch (err) {
      this.logger.error('OpenAI error, falling back to mock:', err);
      return this.mockGenerate(prompt);
    }
  }

  private mockGenerate(prompt: string): GenerationResult {
    const snippets = prompt.toLowerCase();
    const base = snippets.includes('fitness')
      ? 'Transform your body with these proven strategies 💪'
      : snippets.includes('tech')
      ? 'The future of technology is here 🚀'
      : 'Creating amazing content every day ✨';

    return {
      variants: [
        `${base} #content #creator`,
        `${base} — What do you think? Drop a comment below!`,
        `Thread: ${base}\n\nHere's what I learned...`,
      ],
      modelUsed: 'mock',
    };
  }
}
