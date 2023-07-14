import { Injectable, Query } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma.service';
import { SummaryDTO } from './dto/summary.dto';

@Injectable()
export class SummariesService {

  constructor(private prisma: PrismaService) { }

  async create(data: SummaryDTO) {
    const summary = await this.prisma.summary.create({
      data
    })

    return {
      summary
    }
  }


  async findAll(skip: number, take: number, orderBy: boolean) {
    return await this.prisma.summary.findMany({
      skip: skip ? skip : 0,
      take: take ? take : 20,
      orderBy: {
        id: orderBy ? 'asc' : 'desc',
      }
    })
  }

  async findOne(id: number) {
    const summaryExists = await this.checkSummaryExists(id)
    if (!summaryExists) {
      throw new Error("Summary does not exists!");
    }

    return await this.prisma.summary.findUnique({
      where: {
        id,
      }
    })
  }

  async update(id: number, data: SummaryDTO) {
    const summaryExists = await this.checkSummaryExists(id)
    if (!summaryExists) {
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
    const summaryExists = await this.checkSummaryExists(id)
    if (!summaryExists) {
      throw new Error("Summary does not exists!");
    }

    return await this.prisma.summary.delete({
      where: {
        id,
      }
    })
  }

  private async checkSummaryExists(id: number) {
    const summaryExists = await this.prisma.summary.findUnique({
      where: {
        id,
      }
    })
    const exists = summaryExists ? true : false
    return exists
  }
}
