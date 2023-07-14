import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, HttpStatus, Query, UseGuards } from '@nestjs/common';
import { ContactsService } from './contacts.service';
import { ContactDTO } from './dto/contact.dto'
import { AuthGuard } from '../auth/auth.guard';

@UseGuards(AuthGuard)
@Controller('contacts')
export class ContactsController {
  constructor(private readonly contactsService: ContactsService) { }

  @Get()
  async findAll(@Query() query: any) {
    return await this.contactsService.findAll(parseInt(query.skip), parseInt(query.take), query.orderBy)
  }

  @Post()
  async create(@Body() contactDTO: ContactDTO) {
    return await this.contactsService.create(contactDTO);
  }

  @Get(':id')
  async findOne(@Param('id') id: string) {
    try {
      return await this.contactsService.findOne(+id)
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
  async update(@Param('id') id: string, @Body() contactDTO: ContactDTO) {
    try {
      return await this.contactsService.update(+id, contactDTO)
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
      await this.contactsService.remove(+id)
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
