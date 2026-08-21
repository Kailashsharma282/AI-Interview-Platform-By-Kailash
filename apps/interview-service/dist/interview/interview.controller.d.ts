import { InterviewService } from './interview.service';
export declare class InterviewController {
    private readonly interviewService;
    constructor(interviewService: InterviewService);
    createInterview(req: any, role: string, difficulty: string, topics: string, resume?: Express.Multer.File): Promise<{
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
    getInterviews(req: any): Promise<({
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
}
