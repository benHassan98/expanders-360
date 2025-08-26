import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity({
  name: "vendors"
})
export class Vendor {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "name" })
  name: string;

  @Column({ name: "countries_supported", type: "json" })
  countriesSupported: { name: string };

  @Column({ name: "services_offered", type: "json" })
  servicesOffered: { name: string };

  @Column({ name: "rating" })
  rating: number;

  @Column({ name: "response_sla_hours" })
  responseSLA: number;
};
