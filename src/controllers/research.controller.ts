import { Body, Controller, DefaultValuePipe, Get, ParseIntPipe, Post, Query } from '@nestjs/common';
import { ResearchDto } from 'src/dtos/research.dto';
import { ResearchService } from 'src/services/research.service';

@Controller("research")
export class ResearchController {

  constructor(private researchService: ResearchService) { }

  @Post()
  async upload(@Body() researchDto: ResearchDto) {
    return await this.researchService.create(researchDto);
  }

  @Get()
  async search(
    @Query("projectId", new DefaultValuePipe(-1), ParseIntPipe) projectId: number,
    @Query("tag") tag: string,
    @Query("text") text: string
  ) {

    const projectIdList = await this.researchService.findByProjectId(projectId);
    const tagList = await this.researchService.findByTag(tag);
    const textList = await this.researchService.findByText(text);

    return [...projectIdList, ...tagList, ...textList];

  }
}

