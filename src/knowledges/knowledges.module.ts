import { Module } from '@nestjs/common';
import { KnowledgesService } from './knowledges.service';
import { KnowledgesController } from './knowledges.controller';
import { PrismaService } from 'src/database/prisma.service';

@Module({
  controllers: [KnowledgesController],
  providers: [PrismaService, KnowledgesService]
})
export class KnowledgesModule {}
