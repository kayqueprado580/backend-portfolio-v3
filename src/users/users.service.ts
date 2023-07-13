import { Injectable } from '@nestjs/common';
import { Prisma } from '@prisma/client';

import * as bcrypt from 'bcrypt';
import { PrismaService } from 'src/database/prisma.service';
import { UserDTO } from './dto/user.dto';
import { User } from './entities/user.entity';

@Injectable()
export class UsersService {
	constructor(private prisma: PrismaService) { }

	async findAll() {
		return await this.prisma.user.findMany({})
	}

	async findOneByToken(username: string) {
		return await this.prisma.user.findUnique({
			where: {
				username,
			}
		})
	}

	async create(userDTO: UserDTO): Promise<User> {
		const userExists = await this.checkUserExists(userDTO.username, userDTO.email)
		if (userExists) {
			throw new Error("User or email exists!");
		}

		const hash = await bcrypt.hash(userDTO.password, 10)
		const data: Prisma.UserCreateInput = {
			...userDTO,
			password: hash
		}

		const createdUser = await this.prisma.user.create({ data })

		return {
			...createdUser,
			password: undefined,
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

	async comparePwd(password: string, hash: string) {
		return await bcrypt.compare(password, hash);
	}

	private async checkUserExists(username: string, email: string) {
		const usrExists = await this.prisma.user.findUnique({
			where: {
				username,
			}
		})

		const emailExists = await this.prisma.user.findUnique({
			where: {
				email,
			}
		})
		const exists = usrExists || emailExists ? true : false
		return exists
	}

}