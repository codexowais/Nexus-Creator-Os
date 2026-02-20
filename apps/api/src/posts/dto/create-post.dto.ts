import { IsObject, IsOptional, IsArray, IsString, IsDateString } from 'class-validator';

export class CreatePostDto {
  @IsObject()
  content: Record<string, unknown> = {};

  @IsOptional()
  @IsDateString()
  scheduledAt?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  channelIds?: string[];

  @IsString()
  workspaceId: string = '';
}
