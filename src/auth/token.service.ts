import { LoginResponseModel } from '../login/models/response/login-response.model'
import { Employee } from 'src/entities/employee/employee'
import { TokenType } from 'src/enums/token-type'
import { Injectable } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { v4 as uuidv4 } from 'uuid'

@Injectable()
export class TokenService {
  constructor(private jwtService: JwtService) { }

  async generateEmployeeTokenAsync(employee: Employee, roles: Array<string>): Promise<LoginResponseModel> {
    const expiresIn = parseInt(process.env.TOKENS_EMPLOYEE_EXPIRES);
    const payload = {
      username: employee.email,
      name: `${employee.firstName} ${employee.lastName}`,
      email: employee.email,
      sub: employee.id,
      typ: TokenType.Employee,
      roles: roles
    };

    return {
      accessToken: this.jwtService.sign(payload, {
        expiresIn: expiresIn,
        issuer: 'wpro.social/crm',
        audience: 'wpro-crm-api',
        jwtid: uuidv4(),
        secret: process.env.JWT_SECRET,
      }),
      expiresIn: expiresIn,
    };
  }
}
