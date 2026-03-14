import { AuthService } from './auth.service';
import { RegisterDto } from './dto/register.dto';
export declare class AuthController {
    private auth;
    constructor(auth: AuthService);
    register(dto: RegisterDto, res: any): Promise<{
        data: {
            accessToken: string;
        };
    }>;
    login(req: any, res: any): Promise<{
        data: {
            accessToken: string;
        };
    }>;
    refresh(req: any, res: any): Promise<{
        data: {
            accessToken: string;
        };
    }>;
    logout(req: any, res: any): Promise<{
        data: {
            message: string;
        };
    }>;
    googleAuth(): void;
    googleCallback(req: any, res: any): Promise<void>;
    private setRefreshCookie;
}
//# sourceMappingURL=auth.controller.d.ts.map