import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma.service';
import { ContactDTO } from './dto/contact.dto';

@Injectable()
export class ContactsService {

  constructor(private prisma: PrismaService) { }

  async create(data: ContactDTO) {
    const contact = await this.prisma.contact.create({
      data
    })

    return {
      contact
    }
  }


  async findAll(skip: number, take: number, orderBy: boolean) {
    return await this.prisma.contact.findMany({
      skip: skip ? skip : 0,
      take: take ? take : 20,
      orderBy: {
        id: orderBy ? 'asc' : 'desc',
      }
    })
  }

  async findOne(id: number) {
    const contactExists = await this.checkContactsExists(id)
    if (!contactExists) {
      throw new Error("Contacts does not exists!");
    }

    return await this.prisma.contact.findUnique({
      where: {
        id,
      }
    })
  }

  async update(id: number, data: ContactDTO) {
    const contactExists = await this.checkContactsExists(id)
    if (!contactExists) {
      throw new Error("Contacts does not exists!");
    }

    return await this.prisma.contact.update({
      data,
      where:
      {
        id,
      }
    })
  }

  async remove(id: number) {
    const contactExists = await this.checkContactsExists(id)
    if (!contactExists) {
      throw new Error("Contacts does not exists!");
    }

    return await this.prisma.contact.delete({
      where: {
        id,
      }
    })
  }

  private async checkContactsExists(id: number) {
    const contactExists = await this.prisma.contact.findUnique({
      where: {
        id,
      }
    })
    const exists = contactExists ? true : false
    return exists
  }
}
