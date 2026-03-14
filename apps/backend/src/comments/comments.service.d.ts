import { PrismaService } from '../prisma/prisma.service';
export declare class CommentsService {
    private prisma;
    constructor(prisma: PrismaService);
    listByDocument(documentId: string): Promise<({
        replies: ({
            author: {
                id: string;
                email: string;
                name: string;
                avatarUrl: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            text: string;
            authorId: string;
            commentId: string;
        })[];
        author: {
            id: string;
            email: string;
            name: string;
            avatarUrl: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        text: string;
        resolved: boolean;
        anchorStart: number;
        anchorEnd: number;
        documentId: string;
        blockId: string;
        authorId: string;
    })[]>;
    create(data: {
        documentId: string;
        blockId: string;
        authorId: string;
        text: string;
        anchorStart: number;
        anchorEnd: number;
    }): Promise<{
        replies: {
            id: string;
            createdAt: Date;
            text: string;
            authorId: string;
            commentId: string;
        }[];
        author: {
            id: string;
            email: string;
            name: string;
            avatarUrl: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        text: string;
        resolved: boolean;
        anchorStart: number;
        anchorEnd: number;
        documentId: string;
        blockId: string;
        authorId: string;
    }>;
    toggleResolve(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        text: string;
        resolved: boolean;
        anchorStart: number;
        anchorEnd: number;
        documentId: string;
        blockId: string;
        authorId: string;
    }>;
    addReply(commentId: string, authorId: string, text: string): Promise<{
        author: {
            id: string;
            email: string;
            name: string;
            avatarUrl: string | null;
        };
    } & {
        id: string;
        createdAt: Date;
        text: string;
        authorId: string;
        commentId: string;
    }>;
}
//# sourceMappingURL=comments.service.d.ts.map