import { PrismaService } from '../prisma/prisma.service';
export declare class DashboardService {
    private prisma;
    constructor(prisma: PrismaService);
    getRecentDocuments(userId: string): Promise<({
        workspace: {
            name: string;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        title: string;
        workspaceId: string;
        parentId: string | null;
        order: number;
        icon: string | null;
        coverImage: string | null;
        isArchived: boolean;
    })[]>;
    getActivityFeed(userId: string, cursor?: string): Promise<({
        user: {
            id: string;
            email: string;
            name: string;
            avatarUrl: string | null;
        };
        document: {
            id: string;
            title: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        userId: string;
        workspaceId: string;
        documentId: string | null;
        type: import("@prisma/client").$Enums.ActivityType;
        meta: import("@prisma/client/runtime/library").JsonValue | null;
    })[]>;
}
//# sourceMappingURL=dashboard.service.d.ts.map