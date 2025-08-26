import { Entity, Column, PrimaryGeneratedColumn } from "typeorm";

@Entity({
  name: "clients"
})
export class Client {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ name: "company_name" })
  companyName: string;

  @Column({ name: "contact_email" })
  contactEmail: string;

};
