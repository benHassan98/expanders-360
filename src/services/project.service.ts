import { Injectable } from "@nestjs/common";
import { DataSource } from "typeorm";
import { MockSMTPService } from "./mockSMTP.service";

@Injectable()
export class ProjectService {
  constructor(private dataSource: DataSource, private mockSMTPService: MockSMTPService) { }
  async generateMatches(id: number) {
    const result = await this.dataSource.manager.query(`
          INSERT IGNORE INTO matches(project_id, vendor_id, score, created_at)
          SELECT project_id, vendors.id as vendor_id, (C.overlap * 2 + vendors.rating + vendors.response_sla_hours) AS score, NOW() FROM
          (SELECT project_id, B.vendor_id, B.overlap FROM (
          SELECT vendor_id, project_country.id AS project_id FROM (SELECT country, id FROM projects WHERE id = ? ) AS project_country
          INNER JOIN vendors_countries_supported ON project_country.country = vendors_countries_supported.country ) AS A INNER JOIN 
          (SELECT vso.vendor_id AS vendor_id, COUNT(vso.service) AS overlap FROM vendors_services_offered AS vso 
          INNER JOIN ( SELECT project_id, service FROM projects_services_needed WHERE project_id = ? ) as psn 
          ON (vso.service = psn.service) 
          GROUP BY vso.vendor_id HAVING overlap > 0) AS B ON A.vendor_id = B.vendor_id ) AS C 
          INNER JOIN vendors ON vendors.id = C.vendor_id `, [id, id]);
    console.log("matches: ", result);
    if (result["affectedRows"] > 0) {
      const clientEmailResult = await this.dataSource.manager.query(`
         SELECT contact_email FROM ( (SELECT client_id FROM projects WHERE id = ?) AS A
          INNER JOIN clients ON A.client_id = clients.id) 
      `, [id]);
      console.log("client: ", clientEmailResult);
      await this.mockSMTPService.sendTo(clientEmailResult[0]["contact_email"]);
    }

  }

  async getAllProjectsWithMatches() {
    const resultArr = [] as any[];
    const resultMaxId = await this.dataSource.manager.query("SELECT MAX(id) as id FROM projects");
    const maxId = resultMaxId[0]["id"];
    for (let i = 1; i <= maxId; i++) {
      const result = await this.dataSource.manager.query(`
          SELECT project_id FROM (
          SELECT vendor_id, project_country.id AS project_id FROM (SELECT country, id FROM projects WHERE id = ? ) AS project_country
          INNER JOIN vendors_countries_supported ON project_country.country = vendors_countries_supported.country ) AS A INNER JOIN 
          (SELECT vso.vendor_id AS vendor_id, COUNT(vso.service) AS overlap FROM vendors_services_offered AS vso 
          INNER JOIN ( SELECT project_id, service FROM projects_services_needed WHERE project_id = ? ) as psn 
          ON (vso.service = psn.service) 
          GROUP BY vso.vendor_id HAVING overlap > 0) AS B ON A.vendor_id = B.vendor_id  `, [i, i]);
      resultArr.push(...result);
    }

    return resultArr;
  }

  async fillAllMatches() {
    const matchIdArr = (await this.getAllProjectsWithMatches()).map(obj => obj.project_id);
    for (const id of matchIdArr) {
      await this.generateMatches(id);
    }
  }
};
