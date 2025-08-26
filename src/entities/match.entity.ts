import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from "typeorm";

@Entity({
  name: "matches"
})
export class Match {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "project_id" })
  projectId: number;

  @Column({ name: "vendor_id" })
  vendorId: number;

  @Column({ name: "score" })
  score: number;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;

};
