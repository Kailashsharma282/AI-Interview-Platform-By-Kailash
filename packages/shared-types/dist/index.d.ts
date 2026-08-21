export interface User {
    id: string;
    email: string;
    name: string;
    target_role?: string;
    experience_level?: string;
}
export interface Interview {
    id: string;
    user_id: string;
    role: string;
    difficulty: string;
    status: 'CREATED' | 'READY' | 'IN_PROGRESS' | 'PAUSED' | 'COMPLETED' | 'CANCELLED' | 'FAILED';
    start_time?: Date;
    end_time?: Date;
}
export interface Question {
    id: string;
    interview_id: string;
    content: string;
    topic: string;
    order: number;
}
