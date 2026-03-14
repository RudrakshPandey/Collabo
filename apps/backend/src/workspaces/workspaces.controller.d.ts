import { WorkspacesService } from './workspaces.service';
import { CreateWorkspaceDto } from './dto/create-workspace.dto';
import { InviteMemberDto } from './dto/invite-member.dto';
import { UpdateMemberDto } from './dto/update-member.dto';
import { PrismaService } from '../prisma/prisma.service';
export declare class WorkspacesController {
    private workspaces;
    private prisma;
    constructor(workspaces: WorkspacesService, prisma: PrismaService);
    list(user: {
        id: string;
    }): Promise<{
        data: {
            role: import("@prisma/client").$Enums.Role;
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            slug: string;
        }[];
    }>;
    create(user: {
        id: string;
    }, dto: CreateWorkspaceDto): Promise<{
        data: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            slug: string;
        };
    }>;
    findOne(id: string): Promise<{
        data: {
            members: ({
                user: {
                    id: string;
                    email: string;
                    googleId: string | null;
                    name: string;
                    avatarUrl: string | null;
                    hashedPassword: string | null;
                    createdAt: Date;
                    updatedAt: Date;
                };
            } & {
                role: import("@prisma/client").$Enums.Role;
                joinedAt: Date;
                userId: string;
                workspaceId: string;
            })[];
        } & {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            slug: string;
        };
    }>;
    update(id: string, dto: Partial<CreateWorkspaceDto>): Promise<{
        data: {
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            slug: string;
        };
    }>;
    remove(id: string): Promise<void>;
    invite(workspaceId: string, dto: InviteMemberDto): Promise<{
        data: {
            role: import("@prisma/client").$Enums.Role;
            joinedAt: Date;
            userId: string;
            workspaceId: string;
        };
    }>;
    updateMember(workspaceId: string, userId: string, dto: UpdateMemberDto): Promise<{
        data: {
            role: import("@prisma/client").$Enums.Role;
            joinedAt: Date;
            userId: string;
            workspaceId: string;
        };
    }>;
    removeMember(workspaceId: string, userId: string): Promise<void>;
}
//# sourceMappingURL=workspaces.controller.d.ts.map