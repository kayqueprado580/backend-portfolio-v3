import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, HttpStatus, Query, UseGuards } from '@nestjs/common';
import { KnowledgesService } from './knowledges.service';
import { KnowledgeDTO } from './dto/knowledge.dto'
import { AuthGuard } from '../auth/auth.guard';

@UseGuards(AuthGuard)
@Controller('knowledges')
export class KnowledgesController {
  constructor(private readonly knowledgesService: KnowledgesService) { }

  @Get()
  async findAll(@Query() query: any) {
    return await this.knowledgesService.findAll(parseInt(query.skip), parseInt(query.take), query.orderBy)
  }

  @Post()
  async create(@Body() knowledgeDTO: KnowledgeDTO) {
    return await this.knowledgesService.create(knowledgeDTO);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      return await this.knowledgesService.findOne(+id)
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
  async update(@Param('id') id: string, @Body() knowledgeDTO: KnowledgeDTO) {
    try {
      return await this.knowledgesService.update(+id, knowledgeDTO)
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
      await this.knowledgesService.remove(+id)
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
