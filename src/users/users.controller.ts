import { Controller, Get, Post, Body, Patch, Param, Delete, HttpException, HttpStatus, Query, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { UserDTO } from './dto/user.dto'
import { AuthGuard } from '../auth/auth.guard';

@Controller('users')
export class UsersController {

	constructor(private readonly usersService: UsersService) { }

	@UseGuards(AuthGuard)
	@Get()
	async findAll() {
		return await this.usersService.findAll()
	}

	@Post()
	async create(@Body() data: UserDTO) {
		return await this.usersService.create(data);
	}

	// @Get(':id')
	// async findOne(@Param('id') id: string) {
	// 	try {
	// 		return await this.summariesService.findOne(+id)
	// 	} catch (error) {
	// 		throw new HttpException({
	// 			status: HttpStatus.NOT_FOUND,
	// 			error: error.message,
	// 		}, HttpStatus.NOT_FOUND, {
	// 			cause: error
	// 		});
	// 	}
	// }

	// @Patch(':id')
	// async update(@Param('id') id: string, @Body() summaryDTO: SummaryDTO) {
	// 	try {
	// 		return await this.summariesService.update(+id, summaryDTO)
	// 	} catch (error) {
	// 		throw new HttpException({
	// 			status: HttpStatus.NOT_FOUND,
	// 			error: error.message,
	// 		}, HttpStatus.NOT_FOUND, {
	// 			cause: error
	// 		});
	// 	}
	// }

	// @Delete(':id')
	// async remove(@Param('id') id: string) {
	// 	try {
	// 		await this.summariesService.remove(+id)
	// 		return { "message": "successfully removed" }
	// 	} catch (error) {
	// 		throw new HttpException({
	// 			status: HttpStatus.NOT_FOUND,
	// 			error: error.message,
	// 		}, HttpStatus.NOT_FOUND, {
	// 			cause: error
	// 		});
	// 	}
	// }
}
