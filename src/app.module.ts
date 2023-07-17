import { GraphQLModule } from '@nestjs/graphql';
import { ApolloDriver, ApolloDriverConfig } from '@nestjs/apollo';

import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { AuthController } from './auth/auth.controller';
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { SummariesModule } from './summaries/summaries.module';
import { PresentationsModule } from './presentations/presentations.module';
import { KnowledgesModule } from './knowledges/knowledges.module';
import { ProjectsModule } from './projects/projects.module';
import { ContactsModule } from './contacts/contacts.module';

@Module({
      imports: [
            UsersModule,
            AuthModule, SummariesModule, PresentationsModule, KnowledgesModule, ProjectsModule, ContactsModule,
            GraphQLModule.forRoot<ApolloDriverConfig>({
                  driver: ApolloDriver,
                  autoSchemaFile: true,
                  playground: false,
                  include: [
                        SummariesModule, 
                        PresentationsModule, KnowledgesModule, ProjectsModule, 
                        ContactsModule]
            }),
      ],
      controllers: [
            AuthController, AppController],
      providers: [AppService],
})
export class AppModule { }
