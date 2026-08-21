import { PassportStrategy } from '@nestjs/passport';
import { Strategy } from 'passport-github2';
import { Injectable } from '@nestjs/common';

@Injectable()
export class GithubStrategy extends PassportStrategy(Strategy, 'github') {
  constructor() {
    super({
      clientID: process.env.GITHUB_CLIENT_ID || 'dummy-github-client-id',
      clientSecret: process.env.GITHUB_CLIENT_SECRET || 'dummy-github-secret',
      callbackURL: (process.env.API_URL || 'http://localhost:3001') + '/auth/github/callback',
      scope: ['user:email'],
    });
  }

  async validate(accessToken: string, refreshToken: string, profile: any, done: any): Promise<any> {
    const { id, username, emails, displayName } = profile;
    const email = emails && emails.length > 0 ? emails[0].value : `${username}@github.com`;
    const user = {
      provider: 'github',
      providerId: id,
      email: email,
      name: displayName || username,
    };
    done(null, user);
  }
}
