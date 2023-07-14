import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma.service';
import { KnowledgeDTO } from './dto/knowledge.dto';

@Injectable()
export class KnowledgesService {

  constructor(private prisma: PrismaService) { }

  async create(data: KnowledgeDTO) {
    const knowledge = await this.prisma.knowledge.create({
      data
    })

    return {
      knowledge
    }
  }


  async findAll(skip: number, take: number, orderBy: boolean) {
    return await this.prisma.knowledge.findMany({
      skip: skip ? skip : 0,
      take: take ? take : 20,
      orderBy: {
        id: orderBy ? 'asc' : 'desc',
      }
    })
  }

  async findOne(id: number) {
    const knowledgeExists = await this.checkKnowledgesExists(id)
    if (!knowledgeExists) {
      throw new Error("Knowledges does not exists!");
    }

    return await this.prisma.knowledge.findUnique({
      where: {
        id,
      }
    })
  }

  async update(id: number, data: KnowledgeDTO) {
    const knowledgeExists = await this.checkKnowledgesExists(id)
    if (!knowledgeExists) {
      throw new Error("Knowledges does not exists!");
    }

    return await this.prisma.knowledge.update({
      data,
      where:
      {
        id,
      }
    })
  }

  async remove(id: number) {
    const knowledgeExists = await this.checkKnowledgesExists(id)
    if (!knowledgeExists) {
      throw new Error("Knowledges does not exists!");
    }

    return await this.prisma.knowledge.delete({
      where: {
        id,
      }
    })
  }

  private async checkKnowledgesExists(id: number) {
    const knowledgeExists = await this.prisma.knowledge.findUnique({
      where: {
        id,
      }
    })
    const exists = knowledgeExists ? true : false
    return exists
  }
}
