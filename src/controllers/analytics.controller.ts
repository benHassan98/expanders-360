import { Controller, Get } from "@nestjs/common";
import { AnalyticsService } from "src/services/analytics.service";

@Controller()
export class AnalyticsController {

  constructor(private analyticsService: AnalyticsService) { }

  @Get("/analytics/top-vendors")
  async getTopVendors() {
    return await this.analyticsService.getTopVendors();
  }

};
