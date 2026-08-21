"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.InterviewModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const jwt_1 = require("@nestjs/jwt");
const interview_gateway_1 = require("./interview.gateway");
const interview_service_1 = require("./interview.service");
const interview_controller_1 = require("./interview.controller");
const prisma_module_1 = require("../prisma/prisma.module");
const jwt_strategy_1 = require("../auth/jwt.strategy");
let InterviewModule = class InterviewModule {
};
exports.InterviewModule = InterviewModule;
exports.InterviewModule = InterviewModule = __decorate([
    (0, common_1.Module)({
        imports: [
            prisma_module_1.PrismaModule,
            config_1.ConfigModule,
            jwt_1.JwtModule.register({
                secret: process.env.JWT_SECRET || 'super-secret',
            }),
        ],
        controllers: [interview_controller_1.InterviewController],
        providers: [interview_gateway_1.InterviewGateway, interview_service_1.InterviewService, jwt_strategy_1.JwtStrategy],
    })
], InterviewModule);
//# sourceMappingURL=interview.module.js.map