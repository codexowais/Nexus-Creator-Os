import { IsString, IsOptional, IsEnum } from 'class-validator';

export class GenerateDto {
  @IsEnum(['caption', 'hashtag', 'repurpose', 'ab-variant'])
  templateName: 'caption' | 'hashtag' | 'repurpose' | 'ab-variant' = 'caption';

  @IsString()
  niche: string = '';

  @IsEnum(['casual', 'professional', 'witty', 'inspirational'])
  tone: 'casual' | 'professional' | 'witty' | 'inspirational' = 'casual';

  @IsOptional()
  @IsString()
  content?: string;

  @IsOptional()
  @IsString()
  postId?: string;

  @IsString()
  workspaceId: string = '';
}
