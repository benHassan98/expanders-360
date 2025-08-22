import { Injectable } from "@nestjs/common";
import { hashSync } from "bcrypt";



@Injectable()
export class AuthService {
  private readonly users = [
    {
      email: "client@gmail.com",
      password: hashSync("password", 10),
      role: "ROLE_CLIENT"
    },
    {
      email: "admin@gmail.com",
      password: hashSync("password", 10),
      role: "ROLE_ADMIN"
    }
  ];
  findUserByEmail(email: string) {
    return this.users.find(user => user.email === email);
  }
};
