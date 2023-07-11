import { Module } from '@nestjs/common';
import { SummariesService } from './summaries.service';
import { SummariesController } from './summaries.controller';
import { PrismaService } from 'src/database/prisma.service';

@Module({
  controllers: [SummariesController],
  providers: [PrismaService, SummariesService]
})
export class SummariesModule {}
