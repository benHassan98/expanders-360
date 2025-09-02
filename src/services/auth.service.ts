import { Injectable, NotFoundException, UnauthorizedException } from "@nestjs/common";
import { compareSync } from "bcrypt";
import { ClientService } from "./client.service";
import { JwtService } from "@nestjs/jwt";



@Injectable()
export class AuthService {
  constructor(private clientService: ClientService, private jwtService: JwtService) { }
  async signin(email: string, plainPassword: string) {
    const client = await this.clientService.findByEmail(email);
    if (!client) {
      throw new NotFoundException();
    }
    if (!compareSync(plainPassword, client["password"])) {
      throw new UnauthorizedException();
    }

    return {
      accessToken: this.jwtService.sign({
        id: client["id"],
        email: client["contact_email"],
        role: client["role"]
      }, {
        secret: process.env.JWT_SECRET,
        expiresIn: "2d"
      })
    };

  }
};
