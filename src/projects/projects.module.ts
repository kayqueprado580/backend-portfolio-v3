import { Module } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { ProjectsController } from './projects.controller';
import { PrismaService } from 'src/database/prisma.service';
import { ProjectResolver } from 'src/graphql/resolver/project.resolver';

@Module({
  controllers: [ProjectsController],
  providers: [PrismaService, ProjectsService, ProjectResolver]
})
export class ProjectsModule {}
