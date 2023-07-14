import { Injectable} from '@nestjs/common';
import { PrismaService } from 'src/database/prisma.service';
import { PresentationDTO } from './dto/presentation.dto';

@Injectable()
export class PresentationsService {

  constructor(private prisma: PrismaService) {}

  async create(data: PresentationDTO) {
    const presentation = await this.prisma.presentation.create({
      data
    })
    
    return {
      presentation
    }
  }


  async findAll(skip: number, take: number, orderBy: boolean) {
    return await this.prisma.presentation.findMany({
      skip: skip ? skip : 0,
      take: take ? take : 20,
      orderBy: {
        id: orderBy ? 'asc' : 'desc',
      }
    })
  }

  async findOne(id: number) {
    const presentationExists = await this.checkPresentationsExists(id)
    if(!presentationExists)
    {
      throw new Error("Presentations does not exists!");
    }

    return await this.prisma.presentation.findUnique({
      where: {
        id,
      }
    })
  }

  async update(id: number, data: PresentationDTO) {
    const presentationExists = await this.checkPresentationsExists(id)
    if(!presentationExists)
    {
      throw new Error("Presentations does not exists!");
    }

    return await this.prisma.presentation.update({
      data,
      where:
      {
        id,
      }
    })
  }

  async remove(id: number) {
    const presentationExists = await this.checkPresentationsExists(id)
    if(!presentationExists)
    {
      throw new Error("Presentations does not exists!");
    }

    return await this.prisma.presentation.delete({
      where: {
        id,
      }
    })
  }

  private async checkPresentationsExists(id: number)
  {
    const presentationExists = await this.prisma.presentation.findUnique({
      where: {
        id,
      }
    })
    const exists = presentationExists ? true : false
    return exists
  }
}
