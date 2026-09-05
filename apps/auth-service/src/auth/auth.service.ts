import { Injectable, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcrypt';
import { RegisterDto, LoginDto } from './auth.dto';

export interface OAuthProfile {
  provider: string;
  providerId: string;
  email: string;
  name: string;
}

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService
  ) {}

  async register(dto: RegisterDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email }
    });
    if (existingUser) {
      throw new BadRequestException('User with this email already exists');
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

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({
      where: { email: dto.email }
    });
    
    if (!user || !user.password_hash) {
      throw new UnauthorizedException('Invalid credentials');
    }

    const isPasswordValid = await bcrypt.compare(dto.password, user.password_hash);
    if (!isPasswordValid) {
      throw new UnauthorizedException('Invalid credentials');
    }

    return this.generateTokens(user.id, user.email, { name: user.name, target_role: user.target_role });
  }

  async logout(userId: string) {
    await this.prisma.refreshToken.deleteMany({
      where: { user_id: userId }
    });
    return { message: 'Logged out successfully' };
  }

  async refresh(refreshToken: string) {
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
        throw new UnauthorizedException('Invalid or expired refresh token');
      }
      
      await this.prisma.refreshToken.delete({ where: { id: matchedToken.id } });
      const user = await this.prisma.user.findUnique({ where: { id: userId } });
      return this.generateTokens(userId, payload.email, { name: user?.name, target_role: user?.target_role });
    } catch (e) {
      throw new UnauthorizedException('Invalid refresh token');
    }
  }

  async validateOAuthUser(profile: OAuthProfile) {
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
          // target_role and experience_level can be set later by user
        }
      });
    } else if (user.auth_provider === 'LOCAL') {
      // Optional: link account if they previously signed up with email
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

  private async generateTokens(
    userId: string,
    email: string,
    extra?: { name?: string | null; target_role?: string | null },
  ) {
    const payload: Record<string, any> = { sub: userId, email };
    if (extra?.name) payload.name = extra.name;
    if (extra?.target_role) payload.target_role = extra.target_role;
    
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
        expires_at: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 7 days
      }
    });

    return {
      access_token: accessToken,
      refresh_token: refreshToken
    };
  }
}

