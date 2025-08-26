import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Research } from "src/documents/research.document";
import { ResearchDto } from "src/dtos/research.dto";

@Injectable()
export class ResearchService {
  constructor(@InjectModel(Research.name) private researchModel: Model<Research>) { }

  create(researchDto: ResearchDto) {
    const savedResearch = new this.researchModel(researchDto);
    return savedResearch.save();
  }

  findByProjectId(projectId: number) {
    return this.researchModel.find({ projectId }).exec();
  }

  findByTag(tag: string) {
    return this.researchModel.find({
      tags: tag
    }).exec();
  }

  findByText(text: string) {
    const regex = new RegExp(text, 'i');
    return this.researchModel.find({
      $or: [
        {
          title: regex
        },
        {
          content: regex
        }
      ]
    }).exec();
  }
};
