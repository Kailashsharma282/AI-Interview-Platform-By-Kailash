import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { InterviewModule } from './interview/interview.module';
import { RedisModule } from './redis/redis.module';

@Module({
  imports: [InterviewModule, RedisModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
