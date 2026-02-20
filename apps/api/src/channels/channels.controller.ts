import { Controller, Get, Post, Delete, Body, Param, UseGuards, Headers } from '@nestjs/common';
import { ChannelsService } from './channels.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { ConnectChannelDto } from './dto/connect-channel.dto';

@Controller('channels')
@UseGuards(JwtAuthGuard)
export class ChannelsController {
  constructor(private channelsService: ChannelsService) {}

  @Get()
  findAll(@Headers('x-workspace-id') workspaceId: string) {
    return this.channelsService.findByWorkspace(workspaceId);
  }

  @Post('connect')
  connect(@Body() dto: ConnectChannelDto) {
    return this.channelsService.connect(dto);
  }

  @Delete(':id')
  disconnect(@Param('id') id: string, @Headers('x-workspace-id') workspaceId: string) {
    return this.channelsService.disconnect(id, workspaceId);
  }

  @Post(':id/refresh')
  refreshToken(@Param('id') id: string, @Headers('x-workspace-id') workspaceId: string) {
    return this.channelsService.refreshToken(id, workspaceId);
  }
}
