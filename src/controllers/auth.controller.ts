import { Body, Controller, Post, ValidationPipe } from "@nestjs/common";
import { SigninDto } from "src/dtos/signin.dto";
import { AuthService } from "src/services/auth.service";

@Controller()
export class AuthController {
  constructor(private authService: AuthService) { }
  @Post("sign-in")
  async signin(@Body(ValidationPipe) signinDto: SigninDto) {
    return await this.authService.signin(signinDto.email, signinDto.password);
  }
};
