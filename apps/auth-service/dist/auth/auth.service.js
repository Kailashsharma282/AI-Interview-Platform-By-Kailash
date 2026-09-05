"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const jwt_1 = require("@nestjs/jwt");
const prisma_service_1 = require("../prisma/prisma.service");
const bcrypt = __importStar(require("bcrypt"));
let AuthService = class AuthService {
    prisma;
    jwtService;
    constructor(prisma, jwtService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
    }
    async register(dto) {
        const existingUser = await this.prisma.user.findUnique({
            where: { email: dto.email }
        });
        if (existingUser) {
            throw new common_1.BadRequestException('User with this email already exists');
        }
        const hashedPassword = await bcrypt.hash(dto.password, 10);
        const user = await this.prisma.user.create({
            data: {
                email: dto.email,
                password_hash: hashedPassword,
                name: dto.name,
                target_role: dto.target_role,
                experience_level: dto.experience_level
            }
        });
        return this.generateTokens(user.id, user.email, { name: user.name, target_role: user.target_role });
    }
    async login(dto) {
        const user = await this.prisma.user.findUnique({
            where: { email: dto.email }
        });
        if (!user || !user.password_hash) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const isPasswordValid = await bcrypt.compare(dto.password, user.password_hash);
        if (!isPasswordValid) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        return this.generateTokens(user.id, user.email, { name: user.name, target_role: user.target_role });
    }
    async logout(userId) {
        await this.prisma.refreshToken.deleteMany({
            where: { user_id: userId }
        });
        return { message: 'Logged out successfully' };
    }
    async refresh(refreshToken) {
        try {
            const payload = this.jwtService.verify(refreshToken, {
                secret: process.env.JWT_REFRESH_SECRET || 'refreshSecret'
            });
            const userId = payload.sub;
            const dbTokens = await this.prisma.refreshToken.findMany({
                where: { user_id: userId }
            });
            let matchedToken = null;
            for (const t of dbTokens) {
                if (await bcrypt.compare(refreshToken, t.token)) {
                    matchedToken = t;
                    break;
                }
            }
            if (!matchedToken || matchedToken.expires_at < new Date()) {
                throw new common_1.UnauthorizedException('Invalid or expired refresh token');
            }
            await this.prisma.refreshToken.delete({ where: { id: matchedToken.id } });
            const user = await this.prisma.user.findUnique({ where: { id: userId } });
            return this.generateTokens(userId, payload.email, { name: user?.name, target_role: user?.target_role });
        }
        catch (e) {
            throw new common_1.UnauthorizedException('Invalid refresh token');
        }
    }
    async validateOAuthUser(profile) {
        let user = await this.prisma.user.findUnique({
            where: { email: profile.email }
        });
        if (!user) {
            user = await this.prisma.user.create({
                data: {
                    email: profile.email,
                    name: profile.name,
                    auth_provider: profile.provider,
                    provider_id: profile.providerId,
                }
            });
        }
        else if (user.auth_provider === 'LOCAL') {
            user = await this.prisma.user.update({
                where: { id: user.id },
                data: {
                    auth_provider: profile.provider,
                    provider_id: profile.providerId
                }
            });
        }
        return this.generateTokens(user.id, user.email, { name: user.name, target_role: user.target_role });
    }
    async createDemoUser() {
        const demoEmail = 'demo@ai-interview.com';
        let user = await this.prisma.user.findUnique({
            where: { email: demoEmail }
        });
        if (!user) {
            user = await this.prisma.user.create({
                data: {
                    email: demoEmail,
                    name: 'Demo User',
                    target_role: 'Full Stack Engineer',
                    auth_provider: 'LOCAL',
                }
            });
        }
        return this.generateTokens(user.id, user.email, { name: user.name, target_role: user.target_role });
    }
    async generateTokens(userId, email, extra) {
        const payload = { sub: userId, email };
        if (extra?.name)
            payload.name = extra.name;
        if (extra?.target_role)
            payload.target_role = extra.target_role;
        const accessToken = this.jwtService.sign(payload);
        const refreshToken = this.jwtService.sign(payload, {
            secret: process.env.JWT_REFRESH_SECRET || 'refreshSecret',
            expiresIn: '7d'
        });
        const hashedRefresh = await bcrypt.hash(refreshToken, 10);
        await this.prisma.refreshToken.create({
            data: {
                token: hashedRefresh,
                user_id: userId,
                expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)
            }
        });
        return {
            access_token: accessToken,
            refresh_token: refreshToken
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService,
        jwt_1.JwtService])
], AuthService);
//# sourceMappingURL=auth.service.js.map