import { Prop, Schema, SchemaFactory } from "@nestjs/mongoose";
import { HydratedDocument } from "mongoose";

export type ResearchDocument = HydratedDocument<Research>;

@Schema({ collection: process.env.MONGO_COLLECTION })
export class Research {
  @Prop()
  projectId: number;

  @Prop()
  title: string;

  @Prop()
  tags: string[];

  @Prop()
  content: string;
};

export const ResearchSchema = SchemaFactory.createForClass(Research);
