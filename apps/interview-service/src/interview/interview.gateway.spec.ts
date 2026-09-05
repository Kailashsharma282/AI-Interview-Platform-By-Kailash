import { Test, TestingModule } from '@nestjs/testing';
import { InterviewGateway } from './interview.gateway';
import { InterviewService } from './interview.service';
import { RedisService } from '../redis/redis.service';
import { JwtService } from '@nestjs/jwt';

jest.mock('axios', () => ({
  post: jest.fn().mockResolvedValue({
    data: { question: 'Tell me about yourself', score: 85, feedback: 'Great start', follow_up_question: null },
  }),
}));

describe('InterviewGateway', () => {
  let gateway: InterviewGateway;
  let interviewService: InterviewService;
  let redisService: RedisService;
  let jwtService: JwtService;

  const mockInterviewService = {
    updateStatus: jest.fn().mockResolvedValue({ id: 'int-123', status: 'IN_PROGRESS' }),
    saveQuestion: jest.fn().mockResolvedValue({ id: 'q-1', text: 'Tell me about yourself' }),
    saveAnswerAndEvaluation: jest.fn().mockResolvedValue({ id: 'q-1' }),
  };

  const mockRedisService = {
    getSession: jest.fn(),
    setSession: jest.fn(),
  };

  const mockJwtService = {
    verify: jest.fn(),
  };

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        InterviewGateway,
        { provide: InterviewService, useValue: mockInterviewService },
        { provide: RedisService, useValue: mockRedisService },
        { provide: JwtService, useValue: mockJwtService },
      ],
    }).compile();

    gateway = module.get<InterviewGateway>(InterviewGateway);
    interviewService = module.get<InterviewService>(InterviewService);
    redisService = module.get<RedisService>(RedisService);
    jwtService = module.get<JwtService>(JwtService);
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  it('should be defined', () => {
    expect(gateway).toBeDefined();
  });

  describe('handleConnection', () => {
    it('should disconnect if token is missing', () => {
      const mockClient = { handshake: { auth: {} }, disconnect: jest.fn() } as any;
      gateway.handleConnection(mockClient);
      expect(mockClient.disconnect).toHaveBeenCalled();
    });

    it('should authenticate and not disconnect if token is valid', () => {
      const mockClient = { handshake: { auth: { token: 'valid' } }, disconnect: jest.fn(), data: {} } as any;
      mockJwtService.verify.mockReturnValue({ sub: 'user-123' });
      gateway.handleConnection(mockClient);
      expect(mockClient.disconnect).not.toHaveBeenCalled();
      expect(mockClient.data.user).toEqual({ sub: 'user-123' });
    });

    it('should accept Bearer token in headers', () => {
      const mockClient = { handshake: { headers: { authorization: 'Bearer valid-header-token' } }, disconnect: jest.fn(), data: {} } as any;
      mockJwtService.verify.mockReturnValue({ sub: 'user-123' });
      gateway.handleConnection(mockClient);
      expect(mockJwtService.verify).toHaveBeenCalledWith('valid-header-token');
      expect(mockClient.disconnect).not.toHaveBeenCalled();
      expect(mockClient.data.user).toEqual({ sub: 'user-123' });
    });
  });

  describe('handleJoinInterview', () => {
    it('should join room and emit INTERVIEW_STARTED', async () => {
      const mockClient = { data: { user: { sub: 'user-123' } }, join: jest.fn(), emit: jest.fn() } as any;
      const payload = { interviewId: 'int-123' };
      
      mockRedisService.getSession.mockResolvedValue({ id: 'int-123', status: 'CREATED', topics: ['Node.js'] });
      
      await gateway.handleJoinInterview(mockClient, payload);
      
      expect(mockClient.join).toHaveBeenCalledWith('interview_int-123');
      expect(mockInterviewService.updateStatus).toHaveBeenCalledWith('int-123', 'IN_PROGRESS');
      expect(mockClient.emit).toHaveBeenCalledWith('INTERVIEW_STARTED', expect.any(Object));
    });

    it('should emit ERROR if session is not found', async () => {
      const mockClient = { data: { user: { sub: 'user-123' } }, join: jest.fn(), emit: jest.fn() } as any;
      const payload = { interviewId: 'int-missing' };

      mockRedisService.getSession.mockResolvedValue(null);

      await gateway.handleJoinInterview(mockClient, payload);

      expect(mockClient.join).toHaveBeenCalledWith('interview_int-missing');
      expect(mockClient.emit).toHaveBeenCalledWith('ERROR', { message: 'Interview session could not be found' });
      expect(mockInterviewService.updateStatus).not.toHaveBeenCalled();
    });
  });
});
