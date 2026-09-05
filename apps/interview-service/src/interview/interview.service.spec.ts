import { Test, TestingModule } from '@nestjs/testing';
import { InterviewService } from './interview.service';
import { PrismaService } from '../prisma/prisma.service';
import { RedisService } from '../redis/redis.service';

describe('InterviewService', () => {
  let service: InterviewService;
  let prismaService: PrismaService;
  let redisService: RedisService;

  const mockPrismaService = {
    interview: {
      create: jest.fn(),
      findUnique: jest.fn(),
      findMany: jest.fn(),
      update: jest.fn(),
    },
    resume: {
      create: jest.fn(),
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
    setSession: jest.fn(),
    getSession: jest.fn(),
    deleteSession: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InterviewService,
        { provide: PrismaService, useValue: mockPrismaService },
        { provide: RedisService, useValue: mockRedisService },
      ],
    }).compile();

    service = module.get<InterviewService>(InterviewService);
    prismaService = module.get<PrismaService>(PrismaService);
    redisService = module.get<RedisService>(RedisService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('createInterview', () => {
    it('should create an interview, save resume if present, and cache session in Redis', async () => {
      const data = {
        userId: 'user-1',
        role: 'Backend Engineer',
        difficulty: 'Hard',
        topics: ['Node.js', 'Redis'],
        resumeText: 'Experienced Node developer with Redis and Kafka.',
      };
      const createdInterview = {
        id: 'int-123',
        user_id: data.userId,
        role: data.role,
        difficulty: data.difficulty,
        status: 'CREATED',
      };

      mockPrismaService.resume.create.mockResolvedValue({ id: 'res-1' });
      mockPrismaService.interview.create.mockResolvedValue(createdInterview);

      const result = await service.createInterview(data);

      expect(mockPrismaService.resume.create).toHaveBeenCalledWith({
        data: {
          user_id: data.userId,
          parsed_data: JSON.stringify({ text: data.resumeText }),
        },
      });
      expect(mockPrismaService.interview.create).toHaveBeenCalledWith({
        data: {
          user_id: data.userId,
          role: data.role,
          difficulty: data.difficulty,
          status: 'CREATED',
        },
      });
      expect(mockRedisService.setSession).toHaveBeenCalledWith(
        'int-123',
        expect.objectContaining({
          userId: 'user-1',
          role: 'Backend Engineer',
          status: 'CREATED',
        }),
        7200,
      );
      expect(result).toEqual(createdInterview);
    });
  });

  describe('getInterview', () => {
    it('should find interview by id with nested questions and answers', async () => {
      const mockInterview = { id: 'int-123', questions: [] };
      mockPrismaService.interview.findUnique.mockResolvedValue(mockInterview);

      const result = await service.getInterview('int-123');
      expect(mockPrismaService.interview.findUnique).toHaveBeenCalledWith({
        where: { id: 'int-123' },
        include: {
          questions: {
            include: {
              answers: {
                include: {
                  evaluations: true,
                },
              },
            },
          },
        },
      });
      expect(result).toEqual(mockInterview);
    });
  });

  describe('getInterviewsByUser', () => {
    it('should return all interviews for a given user', async () => {
      const mockList = [{ id: 'int-1' }, { id: 'int-2' }];
      mockPrismaService.interview.findMany.mockResolvedValue(mockList);

      const result = await service.getInterviewsByUser('user-1');
      expect(mockPrismaService.interview.findMany).toHaveBeenCalledWith({
        where: { user_id: 'user-1' },
        orderBy: { created_at: 'desc' },
        include: expect.any(Object),
      });
      expect(result).toEqual(mockList);
    });
  });

  describe('updateStatus', () => {
    it('should update status in database and Redis session', async () => {
      mockPrismaService.interview.update.mockResolvedValue({ id: 'int-1', status: 'IN_PROGRESS' });
      mockRedisService.getSession.mockResolvedValue({ status: 'CREATED', role: 'Backend' });

      const result = await service.updateStatus('int-1', 'IN_PROGRESS');

      expect(mockPrismaService.interview.update).toHaveBeenCalledWith({
        where: { id: 'int-1' },
        data: { status: 'IN_PROGRESS' },
      });
      expect(mockRedisService.setSession).toHaveBeenCalledWith(
        'int-1',
        { status: 'IN_PROGRESS', role: 'Backend' },
        7200,
      );
      expect(result.status).toBe('IN_PROGRESS');
    });
  });

  describe('saveQuestion', () => {
    it('should persist a question connected to an interview', async () => {
      mockPrismaService.question.create.mockResolvedValue({ id: 'q-1', content: 'Explain event loop' });

      const result = await service.saveQuestion('int-1', 'Explain event loop', 'Node.js', 1);

      expect(mockPrismaService.question.create).toHaveBeenCalledWith({
        data: {
          content: 'Explain event loop',
          topic: 'Node.js',
          order: 1,
          interview: { connect: { id: 'int-1' } },
        },
      });
      expect(result.id).toBe('q-1');
    });
  });

  describe('saveAnswerAndEvaluation', () => {
    it('should save answer and linked evaluation score and feedback', async () => {
      mockPrismaService.answer.create.mockResolvedValue({ id: 'ans-1' });
      mockPrismaService.evaluation.create.mockResolvedValue({ id: 'eval-1', score: 90 });

      const result = await service.saveAnswerAndEvaluation('q-1', 'The event loop processes tasks...', 90, 'Great answer');

      expect(mockPrismaService.answer.create).toHaveBeenCalledWith({
        data: {
          transcript: 'The event loop processes tasks...',
          question: { connect: { id: 'q-1' } },
        },
      });
      expect(mockPrismaService.evaluation.create).toHaveBeenCalledWith({
        data: {
          score: 90,
          feedback: JSON.stringify({ text: 'Great answer' }),
          answer: { connect: { id: 'ans-1' } },
        },
      });
      expect(result.id).toBe('ans-1');
    });
  });
});
