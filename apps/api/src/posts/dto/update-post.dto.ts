import { IsObject, IsOptional, IsDateString } from 'class-validator';

export class UpdatePostDto {
  @IsOptional()
  @IsObject()
  content?: Record<string, unknown>;

  @IsOptional()
  @IsDateString()
  scheduledAt?: string;
}
