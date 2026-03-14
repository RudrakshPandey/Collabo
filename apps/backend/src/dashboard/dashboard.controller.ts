import { Controller, Get, Query, UseGuards } from '@nestjs/common';
import { DashboardService } from './dashboard.service';
import { JwtAuthGuard } from '../common/guards/jwt-auth.guard';
import { GetUser } from '../common/decorators/get-user.decorator';

@UseGuards(JwtAuthGuard)
@Controller('dashboard')
export class DashboardController {
  constructor(private dashboard: DashboardService) {}

  @Get('recent')
  async recent(@GetUser() user: { id: string }) {
    return { data: await this.dashboard.getRecentDocuments(user.id) };
  }

  @Get('activity')
  async activity(
    @GetUser() user: { id: string },
    @Query('cursor') cursor?: string,
  ) {
    const items = await this.dashboard.getActivityFeed(user.id, cursor);
    const nextCursor = items.length > 0 ? items[items.length - 1].id : undefined;
    return { data: items, meta: { nextCursor } };
  }
}
