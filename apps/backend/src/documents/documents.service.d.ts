import { PrismaService } from '../prisma/prisma.service';
export declare class DocumentsService {
    private prisma;
    constructor(prisma: PrismaService);
    list(workspaceId: string): Promise<{
        id: string;
        title: string;
        workspaceId: string;
        parentId: string | null;
        order: number;
        icon: string | null;
        coverImage: string | null;
        isArchived: boolean;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    create(data: {
        workspaceId: string;
        parentId?: string;
        title?: string;
        userId: string;
    }): Promise<{
        id: string;
        title: string;
        workspaceId: string;
        parentId: string | null;
        order: number;
        icon: string | null;
        coverImage: string | null;
        isArchived: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findById(id: string): Promise<{
        blocks: {
            id: string;
            order: number;
            createdAt: Date;
            updatedAt: Date;
            documentId: string;
            type: string;
            content: import("@prisma/client/runtime/library").JsonValue;
        }[];
    } & {
        id: string;
        title: string;
        workspaceId: string;
        parentId: string | null;
        order: number;
        icon: string | null;
        coverImage: string | null;
        isArchived: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, data: {
        title?: string;
        icon?: string;
        coverImage?: string;
        parentId?: string;
        order?: number;
    }): Promise<{
        id: string;
        title: string;
        workspaceId: string;
        parentId: string | null;
        order: number;
        icon: string | null;
        coverImage: string | null;
        isArchived: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    archive(id: string): Promise<{
        id: string;
        title: string;
        workspaceId: string;
        parentId: string | null;
        order: number;
        icon: string | null;
        coverImage: string | null;
        isArchived: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    updateBlock(blockId: string, content: Record<string, unknown>): Promise<{
        id: string;
        order: number;
        createdAt: Date;
        updatedAt: Date;
        documentId: string;
        type: string;
        content: import("@prisma/client/runtime/library").JsonValue;
    }>;
    insertBlock(data: {
        documentId: string;
        type: string;
        content: Record<string, unknown>;
        order: number;
    }): Promise<{
        id: string;
        order: number;
        createdAt: Date;
        updatedAt: Date;
        documentId: string;
        type: string;
        content: import("@prisma/client/runtime/library").JsonValue;
    }>;
    deleteBlock(blockId: string): Promise<{
        id: string;
        order: number;
        createdAt: Date;
        updatedAt: Date;
        documentId: string;
        type: string;
        content: import("@prisma/client/runtime/library").JsonValue;
    }>;
}
//# sourceMappingURL=documents.service.d.ts.map