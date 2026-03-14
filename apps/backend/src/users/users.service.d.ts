import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';
export declare class UsersService {
    private prisma;
    constructor(prisma: PrismaService);
    findById(id: string): Promise<{
        id: string;
        email: string;
        googleId: string | null;
        name: string;
        avatarUrl: string | null;
        hashedPassword: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    findByEmail(email: string): Promise<{
        id: string;
        email: string;
        googleId: string | null;
        name: string;
        avatarUrl: string | null;
        hashedPassword: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    findByGoogleId(googleId: string): Promise<{
        id: string;
        email: string;
        googleId: string | null;
        name: string;
        avatarUrl: string | null;
        hashedPassword: string | null;
        createdAt: Date;
        updatedAt: Date;
    } | null>;
    create(data: Prisma.UserCreateInput): Promise<{
        id: string;
        email: string;
        googleId: string | null;
        name: string;
        avatarUrl: string | null;
        hashedPassword: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, data: Prisma.UserUpdateInput): Promise<{
        id: string;
        email: string;
        googleId: string | null;
        name: string;
        avatarUrl: string | null;
        hashedPassword: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
//# sourceMappingURL=users.service.d.ts.map