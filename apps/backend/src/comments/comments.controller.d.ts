import { CommentsService } from './comments.service';
import { CreateCommentDto } from './dto/create-comment.dto';
import { CreateReplyDto } from './dto/create-reply.dto';
export declare class CommentsController {
    private comments;
    constructor(comments: CommentsService);
    list(documentId: string): Promise<{
        data: ({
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
        })[];
    }>;
    create(documentId: string, user: {
        id: string;
    }, dto: CreateCommentDto): Promise<{
        data: {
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
        };
    }>;
    resolve(id: string): Promise<{
        data: {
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
        };
    }>;
    reply(commentId: string, user: {
        id: string;
    }, dto: CreateReplyDto): Promise<{
        data: {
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
        };
    }>;
}
//# sourceMappingURL=comments.controller.d.ts.map