import { Injectable } from "@nestjs/common";
import { Cron, CronExpression } from "@nestjs/schedule";
import { DataSource } from "typeorm";

@Injectable()
export class ScheduleService {
  constructor(private dataSource: DataSource) { }

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async refreshMatchesForActiveProjects() {
    console.log("RefreshMatchesForActiveProjects Started");

    const result = await this.dataSource.manager.query(`
     DELETE FROM matches WHERE project_id IN (SELECT id FROM projects WHERE status = 'IN_ACTIVE')`);
    console.log(result);

    console.log("RefreshMatchesForActiveProjects Ended");
  }

  @Cron(CronExpression.EVERY_DAY_AT_MIDNIGHT)
  async flagVendors() {
    console.log("flagVendors Started");

    const result = await this.dataSource.manager.query(`
     UPDATE vendors SET sla_expired = true WHERE response_sla_hours > 10`);
    console.log(result);

    console.log("flagVendors Ended");
  }
};
