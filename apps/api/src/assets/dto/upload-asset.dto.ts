import { IsString, IsOptional, IsArray } from 'class-validator';

export class UploadAssetDto {
  @IsString()
  workspaceId: string = '';

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tags?: string[];
}
