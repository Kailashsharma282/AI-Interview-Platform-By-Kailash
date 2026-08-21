import { Test, TestingModule } from '@nestjs/testing';
import { InterviewGateway } from './interview.gateway';
import { InterviewService } from './interview.service';
import { RedisService } from '../redis/redis.service';
import { JwtService } from '@nestjs/jwt';

describe('InterviewGateway', () => {
  let gateway: InterviewGateway;
  let interviewService: InterviewService;
  let redisService: RedisService;
  let jwtService: JwtService;

  const mockInterviewService = {
    processAnswer: jest.fn(),
  };

  const mockRedisService = {
    get: jest.fn(),
    set: jest.fn(),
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
  });

  describe('handleJoinInterview', () => {
    it('should join room and emit INTERVIEW_STARTED', async () => {
      const mockClient = { data: { user: { sub: 'user-123' } }, join: jest.fn(), emit: jest.fn() } as any;
      const payload = { interviewId: 'int-123' };
      
      mockRedisService.get.mockResolvedValue(JSON.stringify({ id: 'int-123', status: 'CREATED' }));
      
      await gateway.handleJoinInterview(mockClient, payload);
      
      expect(mockClient.join).toHaveBeenCalledWith('int-123');
      expect(mockClient.emit).toHaveBeenCalledWith('INTERVIEW_STARTED', expect.any(Object));
      expect(mockRedisService.set).toHaveBeenCalled(); // Should update status to IN_PROGRESS
    });
  });
});
