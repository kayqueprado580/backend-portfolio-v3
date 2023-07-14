import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, HttpStatus, Query, UseGuards } from '@nestjs/common';
import { PresentationsService } from './presentations.service';
import { PresentationDTO } from './dto/presentation.dto'
import { AuthGuard } from '../auth/auth.guard';

@UseGuards(AuthGuard)
@Controller('presentations')
export class PresentationsController {
  constructor(private readonly presentationsService: PresentationsService) { }

  @Get()
  async findAll(@Query() query: any) {
    return await this.presentationsService.findAll(parseInt(query.skip), parseInt(query.take), query.orderBy)
  }

  @Post()
  async create(@Body() presentationDTO: PresentationDTO) {
    return await this.presentationsService.create(presentationDTO);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      return await this.presentationsService.findOne(+id)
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
  async update(@Param('id') id: string, @Body() presentationDTO: PresentationDTO) {
    try {
      return await this.presentationsService.update(+id, presentationDTO)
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
      await this.presentationsService.remove(+id)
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
