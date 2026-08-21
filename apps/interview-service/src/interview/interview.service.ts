import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';

@Injectable()
export class InterviewService {
  constructor(private prisma: PrismaService, private redisService: RedisService) {}

  async createInterview(data: { userId: string, role: string, difficulty: string, topics: string[], resumeText: string | null }) {
    // 1. Save Resume if present
    if (data.resumeText) {
      await this.prisma.resume.create({
        data: {
          user_id: data.userId,
          parsed_data: JSON.stringify({ text: data.resumeText }),
        }
      });
    }

    // 2. Create Interview
    const interview = await this.prisma.interview.create({
      data: {
        user_id: data.userId,
        role: data.role,
        difficulty: data.difficulty,
        status: 'CREATED'
      }
    });

    // 3. Initialize Redis state
    await this.redisService.setSession(interview.id, {
      userId: data.userId,
      role: data.role,
      difficulty: data.difficulty,
      topics: data.topics,
      resume: data.resumeText,
      status: 'CREATED',
      currentQuestion: 0,
      questionHistory: []
    }, 60 * 60 * 2); // 2 hours TTL

    return interview;
  }

  async getInterview(id: string) {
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

  async getInterviewsByUser(userId: string) {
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
  
  async updateStatus(id: string, status: string) {
    const interview = await this.prisma.interview.update({
      where: { id },
      data: { status }
    });
    
    // Update Redis
    const session = await this.redisService.getSession(id);
    if (session) {
      session.status = status;
      await this.redisService.setSession(id, session, 60 * 60 * 2);
    }
    
    return interview;
  }

  async saveQuestion(interviewId: string, content: string, topic: string, order: number) {
    return this.prisma.question.create({
      data: {
        content,
        topic,
        order,
        interview: { connect: { id: interviewId } }
      }
    });
  }

  async saveAnswerAndEvaluation(questionId: string, transcript: string, score: number, feedback: string) {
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
        answers: { connect: { id: answer.id } }
      }
    });

    return answer;
  }
}

