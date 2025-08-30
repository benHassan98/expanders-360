import { Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";

@Injectable()
export class ClientService {
  constructor(private dataSource: DataSource) { }

  async findByEmail(email: string) {
    const result = await this.dataSource.manager.query(`
    SELECT id, contact_email, company_name, password FROM clients WHERE contact_email = ? `, [email]);
    if (!result.length) {
      return null;
    }
    return {
      ...result[0]
    }

  }
};
