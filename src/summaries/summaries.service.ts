import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma.service';
import { SummaryDTO } from './dto/summary.dto';

@Injectable()
export class SummariesService {

  constructor(private prisma: PrismaService) {}

  async create(data: SummaryDTO) {
    const summary = await this.prisma.summary.create({
      data
    })
    
    return {
      summary
    }
  }

  async findAll() {
    return await this.prisma.summary.findMany({})
  }

  async findOne(id: number) {
    return await this.prisma.summary.findUnique({
      where: {
        id,
      }
    })
  }

  async update(id: number, data: SummaryDTO) {
    const summaryExists = await this.prisma.summary.findUnique({
      where: {
        id,
      }
    })

    if(!summaryExists)
    {
      throw new Error("Summary does not exists!");
    }

    return await this.prisma.summary.update({
      data,
      where:
      {
        id,
      }
    })
  }

  async remove(id: number) {
    return await this.prisma.summary.delete({
      where: {
        id,
      }
    })
  }
}
