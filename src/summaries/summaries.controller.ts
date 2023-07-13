import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, HttpStatus, Query, UseGuards } from '@nestjs/common';
import { SummariesService } from './summaries.service';
import { SummaryDTO } from './dto/summary.dto'
import { AuthGuard } from '../auth/auth.guard';

@UseGuards(AuthGuard)
@Controller('summaries')
  export class SummariesController {
    constructor(private readonly summariesService: SummariesService) { }

    @Get()
    async findAll(@Query() query: any) {
      return await this.summariesService.findAll(parseInt(query.skip), parseInt(query.take), query.orderBy)
    }

    @Post()
    async create(@Body() summaryDTO: SummaryDTO) {
      return await this.summariesService.create(summaryDTO);
    } 

    @Get(':id')
    async findOne(@Param('id') id: string) {
      try {
        return await this.summariesService.findOne(+id)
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
    async update(@Param('id') id: string, @Body() summaryDTO: SummaryDTO) {
      try {
        return await this.summariesService.update(+id, summaryDTO)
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
        await this.summariesService.remove(+id)
        return {"message":"successfully removed"}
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
