import { ExtractJwt, Strategy } from 'passport-jwt';
import { PassportStrategy } from '@nestjs/passport';
import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config'; // Recomendado usar variables de entorno

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: 'TU_CLAVE_SECRETA_SUPER_SEGURA', // ¡OJO! Usa variables de entorno (env) en producción
    });
  }

  async validate(payload: any) {
    // Esto inyecta el objeto `req.user` en tus controladores
    return { userId: payload.sub, email: payload.email, role: payload.role };
  }
}