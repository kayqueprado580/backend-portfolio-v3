import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, HttpStatus, Query, UseGuards } from '@nestjs/common';
import { ProjectsService } from './projects.service';
import { ProjectDTO } from './dto/project.dto'
import { AuthGuard } from '../auth/auth.guard';

@UseGuards(AuthGuard)
@Controller('projects')
export class ProjectsController {
  constructor(private readonly projectsService: ProjectsService) { }

  @Get()
  async findAll(@Query() query: any) {
    return await this.projectsService.findAll(parseInt(query.skip), parseInt(query.take), query.orderBy)
  }

  @Post()
  async create(@Body() projectDTO: ProjectDTO) {
    return await this.projectsService.create(projectDTO);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      return await this.projectsService.findOne(+id)
    } catch (error) {
      throw new HttpException({
        status: HttpStatus.NOT_FOUND,
        error: error.message,
      }, HttpStatus.NOT_FOUND, {
        cause: error
      });
    }
  }

  @Patch(':id')
  async update(@Param('id') id: string, @Body() projectDTO: ProjectDTO) {
    try {
      return await this.projectsService.update(+id, projectDTO)
    } catch (error) {
      throw new HttpException({
        status: HttpStatus.NOT_FOUND,
        error: error.message,
      }, HttpStatus.NOT_FOUND, {
        cause: error
      });
    }
  }

  @Delete(':id')
  async remove(@Param('id') id: string) {
    try {
      await this.projectsService.remove(+id)
      return { "message": "successfully removed" }
    } catch (error) {
      throw new HttpException({
        status: HttpStatus.NOT_FOUND,
        error: error.message,
      }, HttpStatus.NOT_FOUND, {
        cause: error
      });
    }
  }
}
