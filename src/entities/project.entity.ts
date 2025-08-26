import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity({
  name: "projects"
})
export class Project {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "client_id" })
  clientId: number;

  @Column({ name: "country" })
  country: string;

  @Column({ name: "budget" })
  budget: number;

  @Column({ name: "status" })
  status: string;

  @Column({ name: "services_needed", type: "json" })
  servicesNeeded: { name: string }[];
};
