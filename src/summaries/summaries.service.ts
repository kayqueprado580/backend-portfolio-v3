import { Injectable } from '@nestjs/common';
// import { PrismaClient } from '@prisma/client';
import { PrismaService } from 'src/database/prisma.service';
import { SummaryDTO } from './dto/summary.dto'

// import { CreateSummaryDto } from './dto/create-summary.dto';
// import { UpdateSummaryDto } from './dto/update-summary.dto';

@Injectable()
export class SummariesService {

  constructor(private prisma: PrismaService) {}

  async create(data: SummaryDTO) {
    const { title, subtitle, body} = data
    const summary = await this.prisma.summary.create({
      data: 
      {
        title,
        subtitle,
        body
      }
    })
    
    return {
      summary
    }
  }

  async findAll() {
    return this.prisma.summary.findMany()
  }

  findOne(id: number) {
    return this.prisma.summary.findUnique({
      where: {
        id,
      }
    })
  }

  // update(id: number, summaryDTO: SummaryDTO) {
  //   return `This action updates a #${id} summary`;
  // }

  // remove(id: number) {
  //   return `This action removes a #${id} summary`;
  // }
}
