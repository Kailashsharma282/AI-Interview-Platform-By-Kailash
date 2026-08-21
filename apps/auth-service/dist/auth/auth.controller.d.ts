import { AuthService } from './auth.service';
import { RegisterDto, LoginDto } from './auth.dto';
import type { Response } from 'express';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    register(dto: RegisterDto): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    login(dto: LoginDto): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    logout(req: any): Promise<{
        message: string;
    }>;
    refresh(refreshToken: string): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    demo(): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    googleAuth(): Promise<void>;
    googleAuthRedirect(req: any, res: Response): Promise<void>;
    githubAuth(): Promise<void>;
    githubAuthRedirect(req: any, res: Response): Promise<void>;
    linkedinAuth(): Promise<void>;
    linkedinAuthRedirect(req: any, res: Response): Promise<void>;
}
