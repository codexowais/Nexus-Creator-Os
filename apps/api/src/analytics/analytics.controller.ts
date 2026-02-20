import { Controller, Get, Query, UseGuards, Headers } from '@nestjs/common';
import { AnalyticsService } from './analytics.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';

@Controller('analytics')
@UseGuards(JwtAuthGuard)
export class AnalyticsController {
  constructor(private analyticsService: AnalyticsService) {}

  @Get('dashboard')
  getDashboard(@Headers('x-workspace-id') workspaceId: string) {
    return this.analyticsService.getDashboard(workspaceId);
  }

  @Get('timeseries')
  getTimeseries(
    @Headers('x-workspace-id') workspaceId: string,
    @Query('startDate') startDate?: string,
    @Query('endDate') endDate?: string,
  ) {
    return this.analyticsService.getTimeseries(workspaceId, startDate, endDate);
  }

  @Get('posts')
  getPostMetrics(@Headers('x-workspace-id') workspaceId: string) {
    return this.analyticsService.getPostMetrics(workspaceId);
  }

  @Get('demographics')
  getDemographics(@Headers('x-workspace-id') workspaceId: string) {
    return this.analyticsService.getDemographics(workspaceId);
  }
}
