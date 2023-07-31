import { Injectable } from '@nestjs/common';
import { PrismaService } from 'src/database/prisma.service';
import { ProjectDTO } from './dto/project.dto';
import { Prisma } from '@prisma/client';

@Injectable()
export class ProjectsService {

  constructor(private prisma: PrismaService) { }

  async create(data: ProjectDTO) {
    const imageBase64 = data.image.toString('base64');
    const newData: Prisma.ProjectsCreateInput = {
      ...data,
      image: imageBase64,
    };
    const project = await this.prisma.projects.create({
      data: newData,
    });

    // const project = await this.prisma.projects.create({
    //   data
    // })

    return {
      project
    }
  }


  async findAll(skip: number, take: number, orderBy: boolean) {
    return await this.prisma.projects.findMany({
      skip: skip ? skip : 0,
      take: take ? take : 20,
      orderBy: {
        id: orderBy ? 'asc' : 'desc',
      }
    })
  }

  async findOne(id: number) {
    const projectExists = await this.checkProjectsExists(id)
    if (!projectExists) {
      throw new Error("Projects does not exists!");
    }

    return await this.prisma.projects.findUnique({
      where: {
        id,
      }
    })
  }

  async update(id: number, data: ProjectDTO) {
    const projectExists = await this.checkProjectsExists(id)
    if (!projectExists) {
      throw new Error("Projects does not exists!");
    }

    // Converte o buffer da imagem para string base64
    const imageBase64 = data.image?.toString('base64') || null

    // Cria um novo objeto de data para incluir a imagem em base64
    const newData: Prisma.ProjectsUpdateInput = {
      ...data,
      image: imageBase64, // Salva a imagem como string base64 ou null caso não tenha sido fornecida
    }

    const updatedProject = await this.prisma.projects.update({
      data: newData,
      where: {
        id,
      },
    })

    return {
      project: updatedProject,
    }

    // return await this.prisma.projects.update({
    //   data,
    //   where:
    //   {
    //     id,
    //   }
    // })
  }

  async remove(id: number) {
    const projectExists = await this.checkProjectsExists(id)
    if (!projectExists) {
      throw new Error("Projects does not exists!");
    }

    return await this.prisma.projects.delete({
      where: {
        id,
      }
    })
  }

  private async checkProjectsExists(id: number) {
    const projectExists = await this.prisma.projects.findUnique({
      where: {
        id,
      }
    })
    const exists = projectExists ? true : false
    return exists
  }
}
