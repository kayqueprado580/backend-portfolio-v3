import { Module } from '@nestjs/common';
import { KnowledgesService } from './knowledges.service';
import { KnowledgesController } from './knowledges.controller';
import { PrismaService } from 'src/database/prisma.service';
import { KnowledgeResolver } from 'src/graphql/resolver/knowledge.resolver';

@Module({
  controllers: [KnowledgesController],
  providers: [PrismaService, KnowledgesService, KnowledgeResolver]
})
export class KnowledgesModule {}
