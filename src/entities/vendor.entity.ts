import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity({
  name: "vendors"
})
export class Vendor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "name" })
  name: string;

  @Column({ name: "rating" })
  rating: number;

  @Column({ name: "response_sla_hours" })
  responseSLA: number;

  countriesSupported: string[];

  servicesOffered: string[];

};
