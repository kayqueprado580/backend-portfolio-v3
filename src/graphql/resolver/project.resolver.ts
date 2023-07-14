import { Resolver, Query, Args } from "@nestjs/graphql";
import { Project } from "src/projects/entities/project.entity";
import { ProjectsService } from "src/projects/projects.service";

@Resolver()
export class ProjectResolver {
	constructor(private projectsService: ProjectsService) { }

	@Query(() => [Project])
	async projects(
		@Args('skip', { nullable: true }) skip?: number,
		@Args('take', { nullable: true }) take?: number,
	): Promise<Project[]> {
		const projects = await this.projectsService.findAll(skip, take, false)
		return projects
	}

	@Query(() => Project)
	async project(
		@Args('id') id: number,
	): Promise<Project> {
		const project = await this.projectsService.findOne(id)
		return project
	}
}


