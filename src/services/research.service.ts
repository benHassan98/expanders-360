import { Injectable, NotFoundException } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Research } from "src/documents/research.document";
import { ResearchDto } from "src/dtos/research.dto";
import { DataSource } from "typeorm";

@Injectable()
export class ResearchService {
  constructor(@InjectModel(Research.name) private researchModel: Model<Research>, private dataSource: DataSource) { }

  async create(researchDto: ResearchDto) {
    const project_cnt = await this.dataSource.manager.query("SELECT id FROM projects WHERE id = ?", [researchDto.projectId]);
    if (project_cnt.length === 0) {
      throw new NotFoundException();
    }
    const savedResearch = new this.researchModel(researchDto);
    return savedResearch.save();
  }

  find(filterObj: { projectId: number, tag: string | undefined, text: string | undefined }) {
    return this.researchModel.find({
      $or: [
        { projectId: filterObj.projectId },
        {
          tags: filterObj.tag ?? ""
        },
        {
          title: filterObj.text ? new RegExp(filterObj.text, 'i') : ""
        },
        {
          content: filterObj.text ? new RegExp(filterObj.text, 'i') : ""
        }
      ]
    }).exec();
  }
};
