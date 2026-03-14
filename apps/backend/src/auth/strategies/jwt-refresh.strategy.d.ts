import { Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { Request } from 'express';
declare const JwtRefreshStrategy_base: new (...args: any[]) => Strategy;
export declare class JwtRefreshStrategy extends JwtRefreshStrategy_base {
    constructor(config: ConfigService);
    validate(_req: Request, payload: {
        sub: string;
        email: string;
    }): Promise<{
        id: string;
        email: string;
    }>;
}
export {};
//# sourceMappingURL=jwt-refresh.strategy.d.ts.map