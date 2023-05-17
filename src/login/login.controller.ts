import { Body, Controller, Get, Logger, Post, Req, UnauthorizedException, UseGuards, } from '@nestjs/common'
import { LoginRequestRequestModel } from './models/request/login-request.model'
import { AuthGoogleOauthGuard } from 'src/auth/guards/auth-google-oauth.guard'
import { LoginResponseModel } from './models/response/login-response.model'
import { PasswordVerifyState } from 'src/enums/password-verify-state'
import { TokenService } from 'src/auth/token.service'
import { AuthService } from 'src/auth/auth.service'
import { LoginService } from './login.service'
import { ApiTags } from '@nestjs/swagger'

@ApiTags('auth')
@Controller('v1/auth')
export class LoginController {
  private readonly logger = new Logger(LoginController.name);

  constructor(
    private readonly loginService: LoginService,
    private readonly authService: AuthService,
    private readonly tokenService: TokenService
  ) { }

  @Post('login')
  async login(@Body() requestModel: LoginRequestRequestModel): Promise<LoginResponseModel> {
    const employee = await this.loginService.findEmployeeAsync(requestModel.email);

    if (!employee) {
      throw new UnauthorizedException({
        error: 'Invalid credential',
        code: 'INVALID_CREDENTIALS',
      });
    }

    const passwordVerifyResult = await this.authService.verifyPasswordAsync(employee, requestModel.password);

    switch (passwordVerifyResult) {
      case PasswordVerifyState.ReHashRequired:
        const updated = await this.authService.reHashAsync(employee, requestModel.password);
        await this.loginService.updateEmployeePassword(updated, true);
        this.logger.log(`Employee ${employee.id} logged in successfully`);
        break;

      case PasswordVerifyState.Verified:
        this.logger.log(`Employee ${employee.id} logged in successfully`);
        break;

      default:
        throw new UnauthorizedException({
          error: 'Invalid credential',
          code: 'INVALID_CREDENTIALS',
        });
    }

    const roles = await this.loginService.getEmployeeRoles(employee.id);
    return await this.tokenService.generateEmployeeTokenAsync(employee, roles);
  }
}
