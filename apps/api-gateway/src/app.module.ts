import { Module, MiddlewareConsumer, NestModule } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthProxyMiddleware, InterviewProxyMiddleware } from './middleware/proxy.middleware';

@Module({
  imports: [ConfigModule.forRoot({ isGlobal: true })],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer
      .apply(AuthProxyMiddleware)
      .forRoutes(
        'auth',
        'auth/*',
        'api/auth',
        'api/auth/*',
      )
      .apply(InterviewProxyMiddleware)
      .forRoutes(
        'interview',
        'interview/*',
        'interviews',
        'interviews/*',
        'api/interview',
        'api/interview/*',
        'api/interviews',
        'api/interviews/*',
      );
  }
}
