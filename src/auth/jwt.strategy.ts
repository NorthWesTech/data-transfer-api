import { PassportStrategy } from '@nestjs/passport'
import { ExtractJwt, Strategy } from 'passport-jwt'
import { TokenType } from 'src/enums/token-type'
import { Injectable } from '@nestjs/common'

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderWithScheme('bearer'),
      ignoreExpiration: false,
      secretOrKey: process.env.JWT_SECRET,
    });
  }

  async validate(payload: { sub: string; typ: string; roles: string[] }) {
    if (payload.typ == TokenType.Employee) {
      return {
        subject: payload.sub,
        type: payload.typ,
        roles: payload.roles,
      };
    }
  }
}
