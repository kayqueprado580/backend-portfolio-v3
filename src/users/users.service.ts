import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/database/prisma.service';
import { UserDTO } from './dto/user.dto';


@Injectable()
export class UsersService {
	constructor(private prisma: PrismaService) { }

	async findAll() {
		return await this.prisma.user.findMany({})
	}

	async findOneByToken(username: string) {
		// const userExists = await this.checkUserExists(username)
		// if(!userExists)
		// {
		// 	throw new Error("User does not exists!");
		// }

		return await this.prisma.user.findUnique({
			where: {
				username,
			}
		})
	}

	async create(data: UserDTO) {
		const user = await this.prisma.user.create({
			data
		})

		return {
			user
		}
	}

	// async findOne(id: number) {
	//   const summaryExists = await this.checkSummaryExists(id)
	//   if(!summaryExists)
	//   {
	//     throw new Error("Summary does not exists!");
	//   }

	//   return await this.prisma.summary.findUnique({
	//     where: {
	//       id,
	//     }
	//   })
	// }

	// async update(id: number, data: SummaryDTO) {
	//   const summaryExists = await this.checkSummaryExists(id)
	//   if(!summaryExists)
	//   {
	//     throw new Error("Summary does not exists!");
	//   }

	//   return await this.prisma.summary.update({
	//     data,
	//     where:
	//     {
	//       id,
	//     }
	//   })
	// }

	// async remove(id: number) {
	//   const summaryExists = await this.checkSummaryExists(id)
	//   if(!summaryExists)
	//   {
	//     throw new Error("Summary does not exists!");
	//   }

	//   return await this.prisma.summary.delete({
	//     where: {
	//       id,
	//     }
	//   })
	// }

	// private async checkUserExists(username: string)
	// {
	// 	const userExists = await this.prisma.user.findUnique({
	// 		where: {
	// 			username,
	// 		}
	// 	})
	// 	const exists = userExists ? true : false
	// 	return exists
	// }

	// private async generateHash(password) {
	// 	const salt = await bcrypt.genSalt();
	// 	const saltOrRounds = 10;
	// 	const hash = await bcrypt.hash(password, saltOrRounds);
	// }
}
