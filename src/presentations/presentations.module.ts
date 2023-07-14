import { Module } from '@nestjs/common';
import { PresentationsService } from './presentations.service';
import { PresentationsController } from './presentations.controller';
import { PrismaService } from 'src/database/prisma.service';

@Module({
  controllers: [PresentationsController],
  providers: [PrismaService, PresentationsService]
})
export class PresentationsModule {}
