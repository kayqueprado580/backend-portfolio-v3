import { Resolver, Query, Args } from "@nestjs/graphql";
import { Summary } from "src/summaries/entities/summary.entity";
import { SummariesService } from "src/summaries/summaries.service";

@Resolver()
export class SummaryResolver {
	constructor(private summariesService: SummariesService) { }

	@Query(() => [Summary])
	async summaries(
		@Args('skip', { nullable: true }) skip?: number,
		@Args('take', { nullable: true }) take?: number,
	): Promise<Summary[]> {
		const summaries = await this.summariesService.findAll(skip, take, true)
		return summaries
	}

	@Query(() => Summary)
	async summary(
		@Args('id') id: number,
	): Promise<Summary> {
		const summary = await this.summariesService.findOne(id)
		return summary
	}
}


