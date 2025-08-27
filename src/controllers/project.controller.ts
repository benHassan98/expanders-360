import { Controller, Get, Param, ParseIntPipe } from "@nestjs/common";
import { MockSMTPService } from "src/services/mockSMTP.service";
import { DataSource } from "typeorm";

@Controller()
export class ProjectController {

  constructor(private dataSource: DataSource, private mockSMTPService: MockSMTPService) { }

  @Get("projects/:id/matches/rebuild")
  async generateMatches(@Param("id", ParseIntPipe) id: number) {
    const result = await this.dataSource.manager.query(`INSERT IGNORE INTO matches(project_id, vendor_id, score, created_at)
SELECT project_id, vendors.id, (C.overlap * 2 + vendors.rating + vendors.response_sla_hours) AS score, NOW() FROM
(SELECT project_id, B.vendor_id, B.overlap FROM (
SELECT vendor_id, project_country.id AS project_id FROM (SELECT country, id FROM projects WHERE id = ?) AS project_country
INNER JOIN vendors_countries_supported ON project_country.country = vendors_countries_supported.country ) AS A INNER JOIN 
(SELECT vso.vendor_id AS vendor_id, COUNT(vso.service) AS overlap FROM vendors_services_offered AS vso INNER JOIN projects_services_needed AS psn ON (vso.service = psn.service AND psn.project_id = ?) GROUP BY vso.vendor_id HAVING overlap > 0) AS B ON A.vendor_id = B.vendor_id ) AS C INNER JOIN vendors ON vendors.id = C.vendor_id 
`, [id]);
    console.log(result);
    const clientEmailResult = await this.dataSource.manager.query(`
         SELECT client_email from projects WHERE id = ?
          INNER JOIN clients ON client_id = clients.id
`, [id]);
    console.log(clientEmailResult);

    this.mockSMTPService.sendTo(clientEmailResult[0]["client_email"]);
    return result;
  }

};
// INSERT INTO matches(project_id, vendor_id, score, created_at)
// SELECT project_id, vendors.id, (C.overlap * 2 + vendors.rating + vendors.response_sla_hours) AS score, NOW() FROM
//   (SELECT project_id, B.vendor_id, B.overlap FROM(
//     SELECT vendor_id, project_country.id AS project_id FROM(SELECT country, id FROM projects WHERE id = 1) AS project_country
// INNER JOIN vendors_countries_supported ON project_country.country = vendors_countries_supported.country) AS A INNER JOIN
//     (SELECT vso.vendor_id AS vendor_id, COUNT(vso.service) AS overlap FROM vendors_services_offered AS vso INNER JOIN projects_services_needed AS psn ON(vso.service = psn.service AND psn.project_id = 1) GROUP BY vso.vendor_id HAVING overlap > 0) AS B ON A.vendor_id = B.vendor_id) AS C INNER JOIN vendors ON vendors.id = C.vendor_id 
