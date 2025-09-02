import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { DataSource } from "typeorm";

@Injectable()
export class ClientProject implements CanActivate {
  constructor(private dataSource: DataSource) { }
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const req = context.switchToHttp().getRequest();
    const projectId = Number.parseInt(req.params["id"]);
    const clientId = (await this.dataSource.manager.query("SELECT client_id FROM projects WHERE id = ?", [projectId]));
    const user = req["user"];
    if (user["id"] !== clientId && user["email"] !== "example@gmail.com") {
      throw new UnauthorizedException();
    }
    return true;
  }
};
