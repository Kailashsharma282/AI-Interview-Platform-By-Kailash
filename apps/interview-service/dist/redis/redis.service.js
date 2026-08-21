"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.RedisService = void 0;
const common_1 = require("@nestjs/common");
const ioredis_1 = __importDefault(require("ioredis"));
let RedisService = class RedisService {
    client;
    onModuleInit() {
        this.client = new ioredis_1.default(process.env.REDIS_URL || 'redis://localhost:6379');
    }
    onModuleDestroy() {
        this.client.quit();
    }
    async setSession(sessionId, data, ttl) {
        const value = JSON.stringify(data);
        if (ttl) {
            await this.client.set(`interview:${sessionId}`, value, 'EX', ttl);
        }
        else {
            await this.client.set(`interview:${sessionId}`, value);
        }
    }
    async getSession(sessionId) {
        const data = await this.client.get(`interview:${sessionId}`);
        return data ? JSON.parse(data) : null;
    }
    async deleteSession(sessionId) {
        await this.client.del(`interview:${sessionId}`);
    }
    async setRateLimit(key, limit, windowSeconds) {
        const current = await this.client.incr(`rate-limit:${key}`);
        if (current === 1) {
            await this.client.expire(`rate-limit:${key}`, windowSeconds);
        }
        return current <= limit;
    }
};
exports.RedisService = RedisService;
exports.RedisService = RedisService = __decorate([
    (0, common_1.Injectable)()
], RedisService);
//# sourceMappingURL=redis.service.js.map