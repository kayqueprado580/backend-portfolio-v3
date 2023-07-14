import { Resolver, Query, Args } from "@nestjs/graphql";
import { Presentation } from "src/presentations/entities/presentation.entity";
import { PresentationsService } from "src/presentations/presentations.service";

@Resolver()
export class PresentationResolver {
	constructor(private presentationsService: PresentationsService) { }

	@Query(() => [Presentation])
	async presentations(
		@Args('skip', { nullable: true }) skip?: number,
		@Args('take', { nullable: true }) take?: number,
	): Promise<Presentation[]> {
		const presentations = await this.presentationsService.findAll(skip, take, true)
		return presentations
	}

	@Query(() => Presentation)
	async presentation(
		@Args('id') id: number,
	): Promise<Presentation> {
		const presentation = await this.presentationsService.findOne(id)
		return presentation
	}
}


