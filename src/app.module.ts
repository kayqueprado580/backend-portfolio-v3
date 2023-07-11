import { PrismaService } from './database/prisma.service';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SummariesModule } from './summaries/summaries.module';

@Module({
  imports: [SummariesModule],
  controllers: [AppController],
  providers: [
    PrismaService, AppService],
})
export class AppModule { }
