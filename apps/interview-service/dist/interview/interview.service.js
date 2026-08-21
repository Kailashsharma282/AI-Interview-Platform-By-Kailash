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
Object.defineProperty(exports, "__esModule", { value: true });
exports.InterviewService = void 0;
const common_1 = require("@nestjs/common");
const prisma_service_1 = require("../prisma/prisma.service");
const redis_service_1 = require("../redis/redis.service");
let InterviewService = class InterviewService {
    prisma;
    redisService;
    constructor(prisma, redisService) {
        this.prisma = prisma;
        this.redisService = redisService;
    }
    async createInterview(data) {
        if (data.resumeText) {
            await this.prisma.resume.create({
                data: {
                    user_id: data.userId,
                    parsed_data: JSON.stringify({ text: data.resumeText }),
                }
            });
        }
        const interview = await this.prisma.interview.create({
            data: {
                user_id: data.userId,
                role: data.role,
                difficulty: data.difficulty,
                status: 'CREATED'
            }
        });
        await this.redisService.setSession(interview.id, {
            userId: data.userId,
            role: data.role,
            difficulty: data.difficulty,
            topics: data.topics,
            resume: data.resumeText,
            status: 'CREATED',
            currentQuestion: 0,
            questionHistory: []
        }, 60 * 60 * 2);
        return interview;
    }
    async getInterview(id) {
        return this.prisma.interview.findUnique({
            where: { id },
            include: {
                questions: {
                    include: {
                        answers: {
                            include: {
                                evaluations: true
                            }
                        }
                    }
                }
            }
        });
    }
    async getInterviewsByUser(userId) {
        return this.prisma.interview.findMany({
            where: { user_id: userId },
            orderBy: { created_at: 'desc' },
            include: {
                questions: {
                    include: {
                        answers: {
                            include: {
                                evaluations: true
                            }
                        }
                    }
                }
            }
        });
    }
    async updateStatus(id, status) {
        const interview = await this.prisma.interview.update({
            where: { id },
            data: { status }
        });
        const session = await this.redisService.getSession(id);
        if (session) {
            session.status = status;
            await this.redisService.setSession(id, session, 60 * 60 * 2);
        }
        return interview;
    }
    async saveQuestion(interviewId, content, topic, order) {
        return this.prisma.question.create({
            data: {
                content,
                topic,
                order,
                interview: { connect: { id: interviewId } }
            }
        });
    }
    async saveAnswerAndEvaluation(questionId, transcript, score, feedback) {
        const answer = await this.prisma.answer.create({
            data: {
                transcript,
                question: { connect: { id: questionId } },
            }
        });
        await this.prisma.evaluation.create({
            data: {
                score,
                feedback: JSON.stringify({ text: feedback }),
                answer: { connect: { id: answer.id } }
            }
        });
        return answer;
    }
};
exports.InterviewService = InterviewService;
exports.InterviewService = InterviewService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [prisma_service_1.PrismaService, redis_service_1.RedisService])
], InterviewService);
//# sourceMappingURL=interview.service.js.map