import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import Redis from 'ioredis';

@Injectable()
export class RedisService implements OnModuleInit, OnModuleDestroy {
  private client: Redis;

  onModuleInit() {
    this.client = new Redis(process.env.REDIS_URL || 'redis://localhost:6379');
  }

  onModuleDestroy() {
    this.client.quit();
  }

  async setSession(sessionId: string, data: any, ttl?: number) {
    const value = JSON.stringify(data);
    if (ttl) {
      await this.client.set(`interview:${sessionId}`, value, 'EX', ttl);
    } else {
      await this.client.set(`interview:${sessionId}`, value);
    }
  }

  async getSession(sessionId: string): Promise<any | null> {
    const data = await this.client.get(`interview:${sessionId}`);
    return data ? JSON.parse(data) : null;
  }

  async deleteSession(sessionId: string) {
    await this.client.del(`interview:${sessionId}`);
  }

  async setRateLimit(key: string, limit: number, windowSeconds: number): Promise<boolean> {
    const current = await this.client.incr(`rate-limit:${key}`);
    if (current === 1) {
      await this.client.expire(`rate-limit:${key}`, windowSeconds);
    }
    return current <= limit;
  }
}
