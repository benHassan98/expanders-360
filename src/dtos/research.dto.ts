import { IsArray, IsInt, IsString } from "class-validator";

export class ResearchDto {
  @IsInt()
  projectId: number;

  @IsString()
  title: string;

  @IsString()
  content: string;

  @IsArray()
  @IsString({
    each: true
  })
  tags: string[];
};
