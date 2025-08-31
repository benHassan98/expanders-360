import { IsArray, IsInt, IsNotEmpty, IsString } from "class-validator";

export class ResearchDto {
  @IsInt()
  @IsNotEmpty()
  projectId: number;

  @IsString()
  @IsNotEmpty()
  title: string;

  @IsString()
  @IsNotEmpty()
  content: string;

  @IsArray()
  @IsString({
    each: true,
  })
  @IsNotEmpty()
  tags: string[];
};
