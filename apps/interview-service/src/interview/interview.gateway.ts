import {
  WebSocketGateway,
  WebSocketServer,
  SubscribeMessage,
  OnGatewayConnection,
  OnGatewayDisconnect,
  ConnectedSocket,
  MessageBody,
} from '@nestjs/websockets';
import { Server, Socket } from 'socket.io';
import { JwtService } from '@nestjs/jwt';
import { InterviewService } from './interview.service';
import { RedisService } from '../redis/redis.service';

@WebSocketGateway({
  cors: { origin: '*' },
})
export class InterviewGateway implements OnGatewayConnection, OnGatewayDisconnect {
  @WebSocketServer()
  server: Server;

  constructor(
    private jwtService: JwtService,
    private interviewService: InterviewService,
    private redisService: RedisService,
  ) {}

  async handleConnection(client: Socket) {
    try {
      let rawToken = client.handshake?.auth?.token || client.handshake?.headers?.authorization;
      if (!rawToken) throw new Error('No token provided');
      
      const token = rawToken.startsWith('Bearer ') ? rawToken.slice(7) : rawToken;
      const decoded = this.jwtService.verify(token);
      client.data = client.data || {};
      client.data.user = decoded;
      console.log(`Client connected: ${client.id} (User: ${decoded.sub})`);
    } catch (error) {
      console.log(`Connection rejected: ${error.message}`);
      client.disconnect();
    }
  }

  handleDisconnect(client: Socket) {
    console.log(`Client disconnected: ${client.id}`);
  }

  @SubscribeMessage('join_interview')
  async handleJoinInterview(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { interviewId: string },
  ) {
    const { interviewId } = data;
    client.join(`interview_${interviewId}`);
    
    // Check if the user is authorized for this interview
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
      } catch (err) {
        console.error('Failed to generate first question:', err.message);
        client.emit('ERROR', { text: "Sorry, I couldn't connect to the AI to start the interview. Please try again later." });
      }
    }
  }

  @SubscribeMessage('submit_audio')
  async handleSubmitAudio(
    @ConnectedSocket() client: Socket,
    @MessageBody() data: { interviewId: string, audioBlob: Buffer, questionId: string },
  ) {
    client.emit('ANSWER_SUBMITTED', { status: 'processing' });
    
    try {
      const axios = require('axios');
      const aiServiceUrl = process.env.AI_SERVICE_URL || 'http://localhost:8000';
      
      const formData = new FormData();
      formData.append('audio', new Blob([new Uint8Array(data.audioBlob)]), 'audio.webm');
      
      // 1. Transcribe
      const transcribeRes = await axios.post(`${aiServiceUrl}/api/transcribe`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      
      const transcript = transcribeRes.data.transcript;
      client.emit('TRANSCRIPT_FINAL', { transcript });
      
      // 2. Evaluate
      const session = await this.redisService.getSession(data.interviewId);
      
      const evalRes = await axios.post(`${aiServiceUrl}/api/evaluate-answer`, {
        context: session,
        question: "Please evaluate the candidate's answer based on the role.", 
        answer: transcript
      });

      const score = evalRes.data.score;
      const feedback = evalRes.data.feedback;
      const nextQuestion = evalRes.data.follow_up_question;
      
      // 3. Save to database
      await this.interviewService.saveAnswerAndEvaluation(data.questionId, transcript, score, feedback);

      client.emit('ANSWER_EVALUATED', { score, feedback });
      
      if (nextQuestion) {
        // We'd ideally save this question and emit QUESTION_GENERATED
        const newQ = await this.interviewService.saveQuestion(data.interviewId, nextQuestion, session.topics[0] || 'general', (session.currentQuestion || 0) + 1);
        client.emit('FOLLOWUP_GENERATED', { question: nextQuestion, questionId: newQ.id });
      } else {
        await this.interviewService.updateStatus(data.interviewId, 'COMPLETED');
        client.emit('INTERVIEW_COMPLETED', { message: 'Interview is finished.' });
      }

    } catch (err) {
      console.error('Error processing audio:', err.message);
      client.emit('ERROR', { text: "I'm sorry, I had trouble processing that. Could you repeat?" });
    }
  }
}
