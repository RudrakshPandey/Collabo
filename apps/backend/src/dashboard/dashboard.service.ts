import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { DEFAULT_PAGE_SIZE, RECENT_DOCS_LIMIT } from '@collabo/shared';

@Injectable()
export class DashboardService {
  constructor(private prisma: PrismaService) {}

  async getRecentDocuments(userId: string) {
    // Get memberships first to know which workspaces the user belongs to
    const memberships = await this.prisma.membership.findMany({
      where: { userId },
      select: { workspaceId: true },
    });
    const workspaceIds = memberships.map((m) => m.workspaceId);

    return this.prisma.document.findMany({
      where: { workspaceId: { in: workspaceIds }, isArchived: false },
      orderBy: { updatedAt: 'desc' },
      take: RECENT_DOCS_LIMIT,
      include: { workspace: { select: { name: true } } },
    });
  }

  async getActivityFeed(userId: string, cursor?: string) {
    const memberships = await this.prisma.membership.findMany({
      where: { userId },
      select: { workspaceId: true },
    });
    const workspaceIds = memberships.map((m) => m.workspaceId);

    return this.prisma.activity.findMany({
      where: { workspaceId: { in: workspaceIds } },
      orderBy: { createdAt: 'desc' },
      take: DEFAULT_PAGE_SIZE,
      ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
      include: {
        user: { select: { id: true, name: true, avatarUrl: true, email: true } },
        document: { select: { id: true, title: true } },
      },
    });
  }
}
