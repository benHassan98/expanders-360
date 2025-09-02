import { Controller, Get, UseGuards } from "@nestjs/common";
import { AdminGuard } from "src/guards/admin.guard";
import { AnalyticsService } from "src/services/analytics.service";

@UseGuards(AdminGuard)
@Controller()
export class AnalyticsController {

  constructor(private analyticsService: AnalyticsService) { }

  @Get("analytics/top-vendors")
  async getTopVendors() {
    return await this.analyticsService.getTopVendors();
  }

};
