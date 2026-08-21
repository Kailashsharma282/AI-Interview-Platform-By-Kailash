import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto, LoginDto } from './auth.dto';
export interface OAuthProfile {
    provider: string;
    providerId: string;
    email: string;
    name: string;
}
export declare class AuthService {
    private prisma;
    private jwtService;
    constructor(prisma: PrismaService, jwtService: JwtService);
    register(dto: RegisterDto): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    login(dto: LoginDto): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    logout(userId: string): Promise<{
        message: string;
    }>;
    refresh(refreshToken: string): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    validateOAuthUser(profile: OAuthProfile): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    createDemoUser(): Promise<{
        access_token: string;
        refresh_token: string;
    }>;
    private generateTokens;
}
