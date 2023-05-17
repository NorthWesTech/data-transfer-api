import { TokenService } from './token.service'
import { AuthService } from './auth.service'
import { Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'

@Module({
    imports: [
        JwtModule.register({ secret: process.env.JWT_SECRET })
    ],
    providers: [
        AuthService,
        TokenService
    ],
    exports: [
        AuthService,
        TokenService
    ]
})
export class AuthModule { }