import { OnGatewayConnection, OnGatewayDisconnect } from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { InterviewService } from './interview.service';
import { RedisService } from '../redis/redis.service';
export declare class InterviewGateway implements OnGatewayConnection, OnGatewayDisconnect {
    private jwtService;
    private interviewService;
    private redisService;
    server: Server;
    constructor(jwtService: JwtService, interviewService: InterviewService, redisService: RedisService);
    handleConnection(client: Socket): Promise<void>;
    handleDisconnect(client: Socket): void;
    handleJoinInterview(client: Socket, data: {
        interviewId: string;
    }): Promise<void>;
    handleSubmitAudio(client: Socket, data: {
        interviewId: string;
        audioBlob: Buffer;
        questionId: string;
    }): Promise<void>;
}
