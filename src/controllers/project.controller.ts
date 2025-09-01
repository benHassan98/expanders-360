import { Controller, Get, Param, ParseIntPipe } from "@nestjs/common";
import { ProjectService } from "src/services/project.service";

@Controller()
export class ProjectController {

  constructor(private projectService: ProjectService) { }

  @Get("projects/:id/matches/rebuild")
  async generateMatches(@Param("id", ParseIntPipe) id: number) {
    await this.projectService.generateMatches(id);
  }

  @Get("projects/matches")
  async getAllProjectsWithMatches() {
    return await this.projectService.getAllProjectsWithMatches();
  }

  @Get("projects/matches/fill")
  async fillAllMatches() {
    await this.projectService.fillAllMatches();
  }
};
