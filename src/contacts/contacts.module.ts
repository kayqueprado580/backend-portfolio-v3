import { Module } from '@nestjs/common';
import { ContactsService } from './contacts.service';
import { ContactsController } from './contacts.controller';
import { PrismaService } from 'src/database/prisma.service';
import { ContactResolver } from 'src/graphql/resolver/contact.resolver';

@Module({
  controllers: [ContactsController],
  providers: [PrismaService, ContactsService, ContactResolver]
})
export class ContactsModule {}
