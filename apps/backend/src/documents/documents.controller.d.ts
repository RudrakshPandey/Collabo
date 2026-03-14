import { DocumentsService } from './documents.service';
import { CreateDocumentDto } from './dto/create-document.dto';
import { UpdateDocumentDto } from './dto/update-document.dto';
export declare class DocumentsController {
    private docs;
    constructor(docs: DocumentsService);
    list(workspaceId: string): Promise<{
        data: {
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
        }[];
    }>;
    create(user: {
        id: string;
    }, dto: CreateDocumentDto): Promise<{
        data: {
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
        };
    }>;
    findOne(id: string): Promise<{
        data: {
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
        };
    }>;
    update(id: string, dto: UpdateDocumentDto): Promise<{
        data: {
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
        };
    }>;
    archive(id: string): Promise<void>;
}
//# sourceMappingURL=documents.controller.d.ts.map