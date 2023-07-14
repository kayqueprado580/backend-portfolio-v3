import { Module } from '@nestjs/common';

import { SummariesService } from './summaries.service';
import { SummariesController } from './summaries.controller';
import { PrismaService } from 'src/database/prisma.service';
import { SummaryResolver } from 'src/graphql/resolver/summary.resolver';

@Module({
  controllers: [SummariesController],
  providers: [PrismaService, SummariesService, SummaryResolver]
})
export class SummariesModule {}
