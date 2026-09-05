"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InterviewGateway = void 0;
const websockets_1 = require("@nestjs/websockets");
const socket_io_1 = require("socket.io");
const jwt_1 = require("@nestjs/jwt");
const interview_service_1 = require("./interview.service");
const redis_service_1 = require("../redis/redis.service");
let InterviewGateway = class InterviewGateway {
    jwtService;
    interviewService;
    redisService;
    server;
    constructor(jwtService, interviewService, redisService) {
        this.jwtService = jwtService;
        this.interviewService = interviewService;
        this.redisService = redisService;
    }
    async handleConnection(client) {
        try {
            let rawToken = client.handshake?.auth?.token || client.handshake?.headers?.authorization;
            if (!rawToken)
                throw new Error('No token provided');
            const token = rawToken.startsWith('Bearer ') ? rawToken.slice(7) : rawToken;
            const decoded = this.jwtService.verify(token);
            client.data = client.data || {};
            client.data.user = decoded;
            console.log(`Client connected: ${client.id} (User: ${decoded.sub})`);
        }
        catch (error) {
            console.log(`Connection rejected: ${error.message}`);
            client.disconnect();
        }
    }
    handleDisconnect(client) {
        console.log(`Client disconnected: ${client.id}`);
    }
    async handleJoinInterview(client, data) {
        const { interviewId } = data;
        client.join(`interview_${interviewId}`);
        const session = await this.redisService.getSession(interviewId);
        if (!session) {
            client.emit('ERROR', { message: 'Interview session could not be found' });
            return;
        }
        if (session.status === 'CREATED') {
            await this.interviewService.updateStatus(interviewId, 'IN_PROGRESS');
            client.emit('INTERVIEW_STARTED', {
                message: 'Successfully started interview',
            });
            try {
                const axios = require('axios');
                const aiServiceUrl = process.env.AI_SERVICE_URL || 'http://localhost:8000';
                const qRes = await axios.post(`${aiServiceUrl}/api/generate-question`, {
                    context: session,
                    previous_qa: []
                });
                const firstQuestion = qRes.data.question;
                const newQ = await this.interviewService.saveQuestion(interviewId, firstQuestion, session.topics[0] || 'general', 1);
                client.emit('FOLLOWUP_GENERATED', { question: firstQuestion, questionId: newQ.id });
            }
            catch (err) {
                console.error('Failed to generate first question:', err.message);
                client.emit('ERROR', { text: "Sorry, I couldn't connect to the AI to start the interview. Please try again later." });
            }
        }
    }
    async handleSubmitAudio(client, data) {
        client.emit('ANSWER_SUBMITTED', { status: 'processing' });
        try {
            const axios = require('axios');
            const aiServiceUrl = process.env.AI_SERVICE_URL || 'http://localhost:8000';
            const formData = new FormData();
            formData.append('audio', new Blob([new Uint8Array(data.audioBlob)]), 'audio.webm');
            const transcribeRes = await axios.post(`${aiServiceUrl}/api/transcribe`, formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });
            const transcript = transcribeRes.data.transcript;
            client.emit('TRANSCRIPT_FINAL', { transcript });
            const session = await this.redisService.getSession(data.interviewId);
            const evalRes = await axios.post(`${aiServiceUrl}/api/evaluate-answer`, {
                context: session,
                question: "Please evaluate the candidate's answer based on the role.",
                answer: transcript
            });
            const score = evalRes.data.score;
            const feedback = evalRes.data.feedback;
            const nextQuestion = evalRes.data.follow_up_question;
            await this.interviewService.saveAnswerAndEvaluation(data.questionId, transcript, score, feedback);
            client.emit('ANSWER_EVALUATED', { score, feedback });
            if (nextQuestion) {
                const newQ = await this.interviewService.saveQuestion(data.interviewId, nextQuestion, session.topics[0] || 'general', (session.currentQuestion || 0) + 1);
                client.emit('FOLLOWUP_GENERATED', { question: nextQuestion, questionId: newQ.id });
            }
            else {
                await this.interviewService.updateStatus(data.interviewId, 'COMPLETED');
                client.emit('INTERVIEW_COMPLETED', { message: 'Interview is finished.' });
            }
        }
        catch (err) {
            console.error('Error processing audio:', err.message);
            client.emit('ERROR', { text: "I'm sorry, I had trouble processing that. Could you repeat?" });
        }
    }
};
exports.InterviewGateway = InterviewGateway;
__decorate([
    (0, websockets_1.WebSocketServer)(),
    __metadata("design:type", socket_io_1.Server)
], InterviewGateway.prototype, "server", void 0);
__decorate([
    (0, websockets_1.SubscribeMessage)('join_interview'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], InterviewGateway.prototype, "handleJoinInterview", null);
__decorate([
    (0, websockets_1.SubscribeMessage)('submit_audio'),
    __param(0, (0, websockets_1.ConnectedSocket)()),
    __param(1, (0, websockets_1.MessageBody)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [socket_io_1.Socket, Object]),
    __metadata("design:returntype", Promise)
], InterviewGateway.prototype, "handleSubmitAudio", null);
exports.InterviewGateway = InterviewGateway = __decorate([
    (0, websockets_1.WebSocketGateway)({
        cors: { origin: '*' },
    }),
    __metadata("design:paramtypes", [jwt_1.JwtService,
        interview_service_1.InterviewService,
        redis_service_1.RedisService])
], InterviewGateway);
//# sourceMappingURL=interview.gateway.js.map