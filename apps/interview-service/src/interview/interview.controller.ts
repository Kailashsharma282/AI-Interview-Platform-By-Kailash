import { Controller, Post, Get, Param, Body, UseInterceptors, UploadedFile, Req, UseGuards } from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { InterviewService } from './interview.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller(['interview', 'interviews', ''])
@UseGuards(JwtAuthGuard)
export class InterviewController {
  constructor(private readonly interviewService: InterviewService) {}

  @Post(['', 'start'])
  @UseInterceptors(FileInterceptor('resume'))
  async createInterview(
    @Req() req: any,
    @Body('role') role: string,
    @Body('difficulty') difficulty: string,
    @Body('topics') topics: any,
    @UploadedFile() resume?: Express.Multer.File,
  ) {
    const userId = req.user.sub;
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

    let parsedTopics: string[] = [];
    if (Array.isArray(topics)) {
      parsedTopics = topics;
    } else if (typeof topics === 'string') {
      try {
        parsedTopics = JSON.parse(topics || '[]');
      } catch {
        parsedTopics = topics ? [topics] : [];
      }
    }

    const interview = await this.interviewService.createInterview({
      userId,
      role,
      difficulty,
      topics: parsedTopics,
      resumeText: parsedResumeText,
    });

    return interview;
  }

  @Get()
  async getInterviews(@Req() req: any) {
    const userId = req.user.sub;
    // Note: We need a findMany method in InterviewService
    return this.interviewService.getInterviewsByUser(userId);
  }

  @Get(':id')
  async getInterview(@Param('id') id: string) {
    return this.interviewService.getInterview(id);
  }
}
