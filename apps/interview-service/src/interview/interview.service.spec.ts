import { Test, TestingModule } from '@nestjs/testing';
import { InterviewService } from './interview.service';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';
import { HttpService } from '@nestjs/axios';
import { NotFoundException } from '@nestjs/common';
import { of } from 'rxjs';

describe('InterviewService', () => {
  let service: InterviewService;
  let prismaService: PrismaService;
  let redisService: RedisService;
  let httpService: HttpService;

  const mockPrismaService = {
    interview: {
      create: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
    },
    question: {
      create: jest.fn(),
    },
    answer: {
      create: jest.fn(),
    },
    evaluation: {
      create: jest.fn(),
    },
  };

  const mockRedisService = {
    set: jest.fn(),
    get: jest.fn(),
  };

  const mockHttpService = {
    post: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InterviewService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: RedisService, useValue: mockRedisService },
        { provide: HttpService, useValue: mockHttpService },
      ],
    }).compile();

    service = module.get<InterviewService>(InterviewService);
    prismaService = module.get<PrismaService>(PrismaService);
    redisService = module.get<RedisService>(RedisService);
    httpService = module.get<HttpService>(HttpService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createInterview', () => {
    it('should create an interview and cache it in Redis', async () => {
      const dto = { userId: '1', role: 'Backend', difficulty: 'Hard', topics: ['Redis'] };
      const createdInterview = { id: 'int-123', ...dto, status: 'CREATED' };
      
      mockPrismaService.interview.create.mockResolvedValue(createdInterview);
      
      const result = await service.createInterview(dto);
      
      expect(prismaService.interview.create).toHaveBeenCalled();
      expect(redisService.set).toHaveBeenCalledWith('interview:int-123', JSON.stringify(createdInterview), 7200);
      expect(result).toEqual(createdInterview);
    });
  });

  describe('processAnswer', () => {
    it('should process audio, save answer, evaluate, and generate followup', async () => {
      // Mock finding the interview
      mockPrismaService.interview.findUnique.mockResolvedValue({
        id: 'int-123', target_role: 'Backend'
      });

      // Mock Http responses from AI service
      const transcribeResponse = { data: { text: 'I would use Redis cache.' } };
      const evalResponse = { data: { score: 85, feedback: 'Good answer.', follow_up_question: 'What about invalidation?' } };
      
      mockHttpService.post.mockReturnValueOnce(of(transcribeResponse)) // STT
                          .mockReturnValueOnce(of(evalResponse)); // Eval + Generate

      mockPrismaService.answer.create.mockResolvedValue({ id: 'ans-123' });
      mockPrismaService.evaluation.create.mockResolvedValue({ id: 'eval-123' });
      mockPrismaService.question.create.mockResolvedValue({ id: 'q-456', content: 'What about invalidation?' });

      const audioBuffer = Buffer.from('test');
      
      const result = await service.processAnswer('int-123', 'q-123', audioBuffer);
      
      expect(httpService.post).toHaveBeenCalledTimes(2);
      expect(prismaService.answer.create).toHaveBeenCalled();
      expect(prismaService.evaluation.create).toHaveBeenCalled();
      expect(prismaService.question.create).toHaveBeenCalled();

      expect(result).toEqual({
        transcript: 'I would use Redis cache.',
        evaluation: { score: 85, feedback: 'Good answer.' },
        followUp: { id: 'q-456', content: 'What about invalidation?' }
      });
    });

    it('should throw NotFoundException if interview does not exist', async () => {
      mockPrismaService.interview.findUnique.mockResolvedValue(null);
      await expect(service.processAnswer('bad-id', 'q-123', Buffer.from('test')))
        .rejects.toThrow(NotFoundException);
    });
  });
});
