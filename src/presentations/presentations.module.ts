import { Module } from '@nestjs/common';
import { PresentationsService } from './presentations.service';
import { PresentationsController } from './presentations.controller';
import { PrismaService } from 'src/database/prisma.service';
import { PresentationResolver } from 'src/graphql/resolver/presentation.resolver';

@Module({
  controllers: [PresentationsController],
  providers: [PrismaService, PresentationsService, PresentationResolver]
})
export class PresentationsModule {}
