import { Resolver, Query, Args } from "@nestjs/graphql";
import { Knowledge } from "src/knowledges/entities/knowledge.entity";
import { KnowledgesService } from "src/knowledges/knowledges.service";

@Resolver()
export class KnowledgeResolver {
	constructor(private knowledgesService: KnowledgesService) { }

	@Query(() => [Knowledge])
	async knowledges(
		@Args('skip', { nullable: true }) skip?: number,
		@Args('take', { nullable: true }) take?: number,
	): Promise<Knowledge[]> {
		const knowledges = await this.knowledgesService.findAll(skip, take, false)
		return knowledges
	}

	@Query(() => Knowledge)
	async knowledge(
		@Args('id') id: number,
	): Promise<Knowledge> {
		const knowledge = await this.knowledgesService.findOne(id)
		return knowledge
	}
}


