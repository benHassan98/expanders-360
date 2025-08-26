import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";
import { Observable } from "rxjs";

@Injectable()
export class ClientGuard implements CanActivate {
  constructor(private jwtService: JwtService) { }
  canActivate(context: ExecutionContext): boolean | Promise<boolean> | Observable<boolean> {
    const req = context.switchToHttp().getRequest();
    const authHeader = req.headers["Authorization"];
    console.log(authHeader);
    const token = authHeader.split(" ")[1];
    if (!token) {
      throw new UnauthorizedException();
    }
    console.log(token);
    try {
      const payload = this.jwtService.verify(token, {
        secret: process.env.JWT_SECRET
      });
      req["user"] = payload;
      return payload.role === "ROLE_CLIENT";
    } catch (err) {
      throw new UnauthorizedException();
    }
  }

}

