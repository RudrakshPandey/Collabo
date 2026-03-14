import { Strategy as LocalPassportStrategy } from 'passport-local';
import { Strategy as GooglePassportStrategy, VerifyCallback } from 'passport-google-oauth20';
import { ConfigService } from '@nestjs/config';
import { AuthService } from '../auth.service';
declare const LocalStrategy_base: new (...args: any[]) => LocalPassportStrategy;
export declare class LocalStrategy extends LocalStrategy_base {
    private auth;
    constructor(auth: AuthService);
    validate(email: string, password: string): Promise<{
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
declare const GoogleStrategy_base: new (...args: any[]) => GooglePassportStrategy;
export declare class GoogleStrategy extends GoogleStrategy_base {
    constructor(config: ConfigService);
    validate(_accessToken: string, _refreshToken: string, profile: {
        id: string;
        emails: {
            value: string;
        }[];
        displayName: string;
        photos: {
            value: string;
        }[];
    }, done: VerifyCallback): Promise<void>;
}
export {};
//# sourceMappingURL=google.strategy.d.ts.map