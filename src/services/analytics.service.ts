import { Injectable } from "@nestjs/common";
import { InjectModel } from "@nestjs/mongoose";
import { Model } from "mongoose";
import { Research } from "src/documents/research.document";
import { DataSource } from "typeorm";

@Injectable()
export class AnalyticsService {
  constructor(private dataSource: DataSource, @InjectModel(Research.name) private researchModel: Model<Research>) { }

  async getTopVendors() {
    const countryObj: Record<string, number> = {};
    const topVendorsPerCountry = await this.dataSource.manager.query(`
          SELECT F.country, F.project_id FROM
          (SELECT E.*, project_id FROM
          (SELECT vendor_id, country FROM
          (SELECT  C.* , ROW_NUMBER() OVER (PARTITION BY country ORDER BY avg_score) AS row_num FROM 
          (SELECT country, vendor_id, AVG(score) AS avg_score
          FROM (SELECT country, vendor_id, project_id, score, created_at 
          FROM matches INNER JOIN (SELECT id, country FROM projects) AS A ON A.id = project_id) AS B
          WHERE created_at >= NOW() - INTERVAL 30 DAY
          GROUP BY country, vendor_id) AS C) AS D
          WHERE row_num <= 3) AS E INNER JOIN 
          (SELECT vendor_id, project_id FROM matches WHERE created_at >= NOW() - INTERVAL 30 DAY) AS new_matches
          ON new_matches.vendor_id = E.vendor_id) AS F
          INNER JOIN projects ON projects.id = F.project_id
      `);
    console.log(topVendorsPerCountry);

    for (const row of topVendorsPerCountry) {
      const projectCnt = await this.researchModel.countDocuments({ projectId: row["project_id"] });
      countryObj[row["country"]] = countryObj[row["country"]] + projectCnt || 0;
    }

    return countryObj;
  }
};
