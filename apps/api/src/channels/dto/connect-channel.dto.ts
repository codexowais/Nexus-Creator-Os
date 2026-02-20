import { IsEnum, IsString } from 'class-validator';
import { Platform } from '@prisma/client';

export class ConnectChannelDto {
  @IsEnum(Platform)
  platform: Platform = Platform.INSTAGRAM;

  @IsString()
  accessToken: string = '';

  @IsString()
  workspaceId: string = '';
}
