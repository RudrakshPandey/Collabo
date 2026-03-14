import { DashboardService } from './dashboard.service';
export declare class DashboardController {
    private dashboard;
    constructor(dashboard: DashboardService);
    recent(user: {
        id: string;
    }): Promise<{
        data: ({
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
        })[];
    }>;
    activity(user: {
        id: string;
    }, cursor?: string): Promise<{
        data: ({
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
        })[];
        meta: {
            nextCursor: string | undefined;
        };
    }>;
}
//# sourceMappingURL=dashboard.controller.d.ts.map