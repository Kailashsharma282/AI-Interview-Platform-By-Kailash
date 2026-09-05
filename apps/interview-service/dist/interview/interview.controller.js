"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InterviewController = void 0;
const common_1 = require("@nestjs/common");
const platform_express_1 = require("@nestjs/platform-express");
const interview_service_1 = require("./interview.service");
const jwt_auth_guard_1 = require("../auth/jwt-auth.guard");
let InterviewController = class InterviewController {
    interviewService;
    constructor(interviewService) {
        this.interviewService = interviewService;
    }
    async createInterview(req, role, difficulty, topics, resume) {
        const userId = req.user.sub;
        let parsedResumeText = null;
        if (resume) {
            try {
                const pdfParse = require('pdf-parse');
                const data = await pdfParse(resume.buffer);
                parsedResumeText = data.text;
            }
            catch (err) {
                console.error('Failed to parse PDF', err);
            }
        }
        let parsedTopics = [];
        if (Array.isArray(topics)) {
            parsedTopics = topics;
        }
        else if (typeof topics === 'string') {
            try {
                parsedTopics = JSON.parse(topics || '[]');
            }
            catch {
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
    async getInterviews(req) {
        const userId = req.user.sub;
        return this.interviewService.getInterviewsByUser(userId);
    }
    async getInterview(id) {
        return this.interviewService.getInterview(id);
    }
};
exports.InterviewController = InterviewController;
__decorate([
    (0, common_1.Post)(['', 'start']),
    (0, common_1.UseInterceptors)((0, platform_express_1.FileInterceptor)('resume')),
    __param(0, (0, common_1.Req)()),
    __param(1, (0, common_1.Body)('role')),
    __param(2, (0, common_1.Body)('difficulty')),
    __param(3, (0, common_1.Body)('topics')),
    __param(4, (0, common_1.UploadedFile)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object, String, String, Object, Object]),
    __metadata("design:returntype", Promise)
], InterviewController.prototype, "createInterview", null);
__decorate([
    (0, common_1.Get)(),
    __param(0, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [Object]),
    __metadata("design:returntype", Promise)
], InterviewController.prototype, "getInterviews", null);
__decorate([
    (0, common_1.Get)(':id'),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], InterviewController.prototype, "getInterview", null);
exports.InterviewController = InterviewController = __decorate([
    (0, common_1.Controller)(['interview', 'interviews', '']),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard),
    __metadata("design:paramtypes", [interview_service_1.InterviewService])
], InterviewController);
//# sourceMappingURL=interview.controller.js.map