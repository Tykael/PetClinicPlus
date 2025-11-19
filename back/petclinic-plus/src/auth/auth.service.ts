import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from '../user/user.service';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';

@Injectable()
export class AuthService {
  constructor(
    private usersService: UserService,
    private jwtService: JwtService,
  ) {}

  // Validar usuario y contraseña
  async validateUser(email: string, pass: string): Promise<any> {
    const user = await this.usersService.findOneByEmail(email);
    
    if (user && (await bcrypt.compare(pass, user.password))) {
      // Eliminamos el password del objeto antes de retornarlo
      const { password, ...result } = user;
      return result;
    }
    return null;
  }

  // Generar el token JWT (Login)
  async login(user: any) {
    const payload = { 
      sub: user.id, 
      email: user.email, 
      role: user.role.name // Incluimos el rol en el token para verificar permisos fácil
    };
    
    return {
      access_token: this.jwtService.sign(payload),
      user: {
        id: user.id,
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        role: user.role.name
      }
    };
  }

  async register(registerDto: any) {
      // Aquí llamarías al create del UsersService
      // Asegúrate de asignar un Rol por defecto si no viene en el DTO
      return this.usersService.create(registerDto);
  }
}