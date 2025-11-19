import { Controller, Request, Post, UseGuards, Body, Get } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthGuard } from '@nestjs/passport';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  // Endpoint público para login
  @Post('login')
  async login(@Body() body) {
    // En un caso real, usa un Guard local o valida aquí manualmente
    // Simplificado para el ejemplo:
    const user = await this.authService.validateUser(body.email, body.password);
    if (!user) {
      throw new Error('Credenciales inválidas');
    }
    return this.authService.login(user);
  }

  @Post('register')
  async register(@Body() body) {
    return this.authService.register(body);
  }

  // Ejemplo de ruta protegida
  @UseGuards(AuthGuard('jwt'))
  @Get('profile')
  getProfile(@Request() req) {
    return req.user;
  }
}