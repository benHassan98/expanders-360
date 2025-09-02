import { Body, Controller, DefaultValuePipe, Get, ParseIntPipe, Post, Query, UseGuards, ValidationPipe } from '@nestjs/common';
import { ResearchDto } from 'src/dtos/research.dto';
import { AdminGuard } from 'src/guards/admin.guard';
import { ResearchService } from 'src/services/research.service';

@UseGuards(AdminGuard)
@Controller("research")
export class ResearchController {

  constructor(private researchService: ResearchService) { }

  @Post()
  async upload(@Body(ValidationPipe) researchDto: ResearchDto) {
    return await this.researchService.create(researchDto);
  }

  @Get()
  async search(
    @Query("projectId", new DefaultValuePipe(-1), ParseIntPipe) projectId: number,
    @Query("tag") tag: string,
    @Query("text") text: string
  ) {

    return await this.researchService.find({
      projectId,
      tag: tag,
      text: text
    });

  }
}

