import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginRequest, UserRegister } from './dto/auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('register')
  @HttpCode(HttpStatus.CREATED)
  async register(@Body() body: UserRegister) {
    return this.authService.registerUser(body);
  }

  @Post('login')
  @HttpCode(HttpStatus.CREATED)
  async login(@Body() body: LoginRequest) {
    return this.authService.login(body);
  }
}
