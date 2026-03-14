import { PrismaService } from '../prisma/prisma.service';
import { Role } from '@collabo/shared';
export declare class WorkspacesService {
    private prisma;
    constructor(prisma: PrismaService);
    listForUser(userId: string): Promise<{
        role: import("@prisma/client").$Enums.Role;
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
    }[]>;
    create(userId: string, name: string, slug: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
    }>;
    findById(id: string): Promise<{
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
    }>;
    update(id: string, data: {
        name?: string;
        slug?: string;
    }): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
    }>;
    delete(id: string): Promise<{
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        slug: string;
    }>;
    invite(workspaceId: string, email: string, role: Role, prismaService: PrismaService): Promise<{
        role: import("@prisma/client").$Enums.Role;
        joinedAt: Date;
        userId: string;
        workspaceId: string;
    }>;
    updateMemberRole(workspaceId: string, userId: string, role: Role): Promise<{
        role: import("@prisma/client").$Enums.Role;
        joinedAt: Date;
        userId: string;
        workspaceId: string;
    }>;
    removeMember(workspaceId: string, userId: string): Promise<{
        role: import("@prisma/client").$Enums.Role;
        joinedAt: Date;
        userId: string;
        workspaceId: string;
    }>;
    getUserRole(workspaceId: string, userId: string): Promise<Role | null>;
}
//# sourceMappingURL=workspaces.service.d.ts.map