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
   SELECT country, project_id FROM (SELECT A.*, ROW_NUMBER() OVER (PARTITION BY country) AS row_num FROM
  (SELECT country, vendor_id, project_id, AVG(score) AS avg_score
  FROM matches WHERE created_at >= NOW() - INTERVAL 30 DAY
  GROUP BY country, vendor_id) AS A ) AS ranked_data WHERE row_num <= 3;`);

    topVendorsPerCountry.forEach(async (row: { country: string, project_id: number }) => {
      const projectCnt = await this.researchModel.countDocuments({ projectId: row["project_id"] });
      console.log(row);
      countryObj[row["country"]] = countryObj[row["country"]] || countryObj[row["country"]] + projectCnt;
    });

    return countryObj;
  }
};
