import { AuthGuard } from '@nestjs/passport'
import { Injectable } from '@nestjs/common'

@Injectable()
export class AuthGoogleOauthGuard extends AuthGuard('google') {}