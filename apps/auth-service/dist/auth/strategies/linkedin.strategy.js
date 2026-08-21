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
Object.defineProperty(exports, "__esModule", { value: true });
exports.LinkedinStrategy = void 0;
const passport_1 = require("@nestjs/passport");
const passport_linkedin_oauth2_1 = require("passport-linkedin-oauth2");
const common_1 = require("@nestjs/common");
let LinkedinStrategy = class LinkedinStrategy extends (0, passport_1.PassportStrategy)(passport_linkedin_oauth2_1.Strategy, 'linkedin') {
    constructor() {
        super({
            clientID: process.env.LINKEDIN_CLIENT_ID || 'dummy-linkedin-client-id',
            clientSecret: process.env.LINKEDIN_CLIENT_SECRET || 'dummy-linkedin-secret',
            callbackURL: (process.env.API_URL || 'http://localhost:3001') + '/auth/linkedin/callback',
            scope: ['r_emailaddress', 'r_liteprofile'],
        });
    }
    async validate(accessToken, refreshToken, profile, done) {
        const { id, emails, displayName } = profile;
        const email = emails && emails.length > 0 ? emails[0].value : `${id}@linkedin.com`;
        const user = {
            provider: 'linkedin',
            providerId: id,
            email: email,
            name: displayName,
        };
        done(null, user);
    }
};
exports.LinkedinStrategy = LinkedinStrategy;
exports.LinkedinStrategy = LinkedinStrategy = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], LinkedinStrategy);
//# sourceMappingURL=linkedin.strategy.js.map