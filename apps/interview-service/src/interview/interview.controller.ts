import { Controller, Post, Get, Param, Body, UseInterceptors, UploadedFile, Req } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { InterviewService } from './interview.service';

@Controller()
export class InterviewController {
  constructor(private readonly interviewService: InterviewService) {}

  @Post()
  @UseInterceptors(FileInterceptor('resume'))
  async createInterview(
    @Req() req: any,
    @Body('role') role: string,
    @Body('difficulty') difficulty: string,
    @Body('topics') topics: string, // JSON stringified array
    @UploadedFile() resume?: Express.Multer.File,
  ) {
    const userId = req.user?.sub || 'test-user-id'; // In reality from JWT AuthGuard
    let parsedResumeText = null;

    if (resume) {
      try {
        const pdfParse = require('pdf-parse');
        const data = await pdfParse(resume.buffer);
        parsedResumeText = data.text;
      } catch (err) {
        console.error('Failed to parse PDF', err);
      }
    }

    const interview = await this.interviewService.createInterview({
      userId,
      role,
      difficulty,
      topics: JSON.parse(topics || '[]'),
      resumeText: parsedResumeText,
    });

    return interview;
  }

  @Get()
  async getInterviews(@Req() req: any) {
    const userId = req.user?.sub || 'test-user-id'; // In reality from JWT AuthGuard
    // Note: We need a findMany method in InterviewService
    return this.interviewService.getInterviewsByUser(userId);
  }

  @Get(':id')
  async getInterview(@Param('id') id: string) {
    return this.interviewService.getInterview(id);
  }
}
