import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-linkedin-oauth2';
import { Injectable } from '@nestjs/common';

@Injectable()
export class LinkedinStrategy extends PassportStrategy(Strategy, 'linkedin') {
  constructor() {
    super({
      clientID: process.env.LINKEDIN_CLIENT_ID || 'dummy-linkedin-client-id',
      clientSecret: process.env.LINKEDIN_CLIENT_SECRET || 'dummy-linkedin-secret',
      callbackURL: (process.env.API_URL || 'http://localhost:3001') + '/auth/linkedin/callback',
      scope: ['r_emailaddress', 'r_liteprofile'],
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: any, done: any): Promise<any> {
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
}
