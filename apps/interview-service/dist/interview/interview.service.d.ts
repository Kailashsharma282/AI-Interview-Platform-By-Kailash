import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';
export declare class InterviewService {
    private prisma;
    private redisService;
    constructor(prisma: PrismaService, redisService: RedisService);
    createInterview(data: {
        userId: string;
        role: string;
        difficulty: string;
        topics: string[];
        resumeText: string | null;
    }): Promise<{
        id: string;
        created_at: Date;
        user_id: string;
        role: string;
        difficulty: string;
        status: string;
        start_time: Date | null;
        end_time: Date | null;
        updated_at: Date;
    }>;
    getInterview(id: string): Promise<({
        questions: ({
            answers: ({
                evaluations: {
                    id: string;
                    created_at: Date;
                    score: number;
                    feedback: import("@prisma/client/runtime/library").JsonValue;
                    answer_id: string;
                }[];
            } & {
                id: string;
                created_at: Date;
                transcript: string;
                audio_url: string | null;
                question_id: string;
            })[];
        } & {
            id: string;
            created_at: Date;
            content: string;
            topic: string;
            order: number;
            interview_id: string;
        })[];
    } & {
        id: string;
        created_at: Date;
        user_id: string;
        role: string;
        difficulty: string;
        status: string;
        start_time: Date | null;
        end_time: Date | null;
        updated_at: Date;
    }) | null>;
    getInterviewsByUser(userId: string): Promise<({
        questions: ({
            answers: ({
                evaluations: {
                    id: string;
                    created_at: Date;
                    score: number;
                    feedback: import("@prisma/client/runtime/library").JsonValue;
                    answer_id: string;
                }[];
            } & {
                id: string;
                created_at: Date;
                transcript: string;
                audio_url: string | null;
                question_id: string;
            })[];
        } & {
            id: string;
            created_at: Date;
            content: string;
            topic: string;
            order: number;
            interview_id: string;
        })[];
    } & {
        id: string;
        created_at: Date;
        user_id: string;
        role: string;
        difficulty: string;
        status: string;
        start_time: Date | null;
        end_time: Date | null;
        updated_at: Date;
    })[]>;
    updateStatus(id: string, status: string): Promise<{
        id: string;
        created_at: Date;
        user_id: string;
        role: string;
        difficulty: string;
        status: string;
        start_time: Date | null;
        end_time: Date | null;
        updated_at: Date;
    }>;
    saveQuestion(interviewId: string, content: string, topic: string, order: number): Promise<{
        id: string;
        created_at: Date;
        content: string;
        topic: string;
        order: number;
        interview_id: string;
    }>;
    saveAnswerAndEvaluation(questionId: string, transcript: string, score: number, feedback: string): Promise<{
        id: string;
        created_at: Date;
        transcript: string;
        audio_url: string | null;
        question_id: string;
    }>;
}
