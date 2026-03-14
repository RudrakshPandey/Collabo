import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import { UsersService } from '../users/users.service';
import { RegisterDto } from './dto/register.dto';
export declare class AuthService {
    private prisma;
    private users;
    private jwt;
    private config;
    constructor(prisma: PrismaService, users: UsersService, jwt: JwtService, config: ConfigService);
    register(dto: RegisterDto): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    validateLocal(email: string, password: string): Promise<{
        id: string;
        email: string;
        googleId: string | null;
        name: string;
        avatarUrl: string | null;
        hashedPassword: string | null;
        createdAt: Date;
        updatedAt: Date;
    }>;
    login(userId: string, email: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    refreshTokens(userId: string, refreshToken: string): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    logout(refreshToken: string): Promise<void>;
    handleGoogleCallback(googleUser: {
        googleId: string;
        email: string;
        name: string;
        avatarUrl?: string;
    }): Promise<{
        accessToken: string;
        refreshToken: string;
    }>;
    private issueTokens;
}
//# sourceMappingURL=auth.service.d.ts.map