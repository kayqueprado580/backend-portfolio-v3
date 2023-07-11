import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma.service';
import { SummaryDTO } from './dto/summary.dto'

// import { CreateSummaryDto } from './dto/create-summary.dto';
// import { UpdateSummaryDto } from './dto/update-summary.dto';

@Injectable()
export class SummariesService {

  constructor(private prisma: PrismaService) {}

  create(summaryDTO: SummaryDTO) {
    const { title, subtitle, body} = summaryDTO
    const summary = this.prisma.summary.create({
      data: 
      {
        title,
        subtitle,
        body,
        userId: 1,
      }
    })
    
    return {
      summary
    }
  }

  findAll() {
    return `This action returns all summaries`;
  }

  findOne(id: number) {
    return `This action returns a #${id} summary`;
  }

  update(id: number, summaryDTO: SummaryDTO) {
    return `This action updates a #${id} summary`;
  }

  remove(id: number) {
    return `This action removes a #${id} summary`;
  }
}
