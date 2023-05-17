import { DataTransferModule } from './service/data-transfer.module'
import { User } from './entities/user/user'
import { Content } from './entities/content/content'
import { Employee } from './entities/employee/employee'
import { Calendar } from './entities/calendar/calendar.entity'
import { LoginModule } from './login/login.module'
import { JwtStrategy } from './auth/jwt.strategy'
import { PassportModule } from '@nestjs/passport'
import { AppController } from './app.controller'
import { TypeOrmModule } from '@nestjs/typeorm'
import { AuthModule } from './auth/auth.module'
import { AppService } from './app.service'
import { CacheModule, Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { Tag } from './entities/content/tag'
import { ContentTag } from './entities/content/content-tag'
import { Country } from './entities/country'
import { AppVersion } from './entities/app-version'
import { EmployeeRole } from './entities/employee/employee-role'
import { Role } from './entities/employee/role'
import { Faq } from './entities/faq'
import { Language } from './entities/language'
import { VideoLink } from './entities/video-link'
import { UserAddress } from './entities/user/user-address'
import { ContractLevel } from './entities/contract-level'
import { ContractTemplate } from './entities/contract-template'
import { UserEmail } from './entities/user/user-email'
import { UserFollower } from './entities/user/user-follower'
import { UserPhone } from './entities/user/user-phone'
import { SocialMedia } from './entities/social-media'
import { UserContract } from './entities/user/user-contract'
import { UserFile } from './entities/user/user-file'
import { UserNote } from './entities/user/user-note'
import { UserSocial } from './entities/user/user-social'
import { UtilModule } from './utils/util.module'
import { EventEmitterModule } from '@nestjs/event-emitter'
import * as dotenv from 'dotenv'
import { Company } from './entities/company'
import { Project } from './entities/project'
import { MailTemplate } from './entities/mail-template'
import { SocialMediaVerify } from './entities/social-media-verify'
import { CalendarToken } from './entities/calendar/calendar-token.entity'
import { TaskReport } from './entities/calendar/task-report'
import { SharedDetail } from './entities/shared-detail'

dotenv.config()

@Module({
    imports: [
        CacheModule.register(),
        EventEmitterModule.forRoot(),
        PassportModule.register({
            defaultStrategy: 'jwt',
        }),
        JwtModule.register({
            secret: process.env.JWT_SECRET,
        }),
        TypeOrmModule.forRoot({
            type: 'postgres',
            host: process.env.TYPEORM_HOST,
            port: Number(),
            username: process.env.TYPEORM_USERNAME,
            password: process.env.TYPEORM_PASSWORD,
            database: process.env.TYPEORM_DB,
            entities: [
                Tag,
                Faq,
                Role,
                Country,
                Content,
                Employee,
                Calendar,
                ContentTag,
                EmployeeRole,
                AppVersion,
                Language,
                VideoLink,
                UserEmail,
                UserAddress,
                UserFollower,
                ContractLevel,
                ContractTemplate,
                UserPhone,
                SocialMedia,
                UserContract,
                UserFile,
                UserNote,
                UserSocial,
                User,
                Company,
                Project,
                MailTemplate,
                SocialMediaVerify,
                CalendarToken,
                TaskReport,
                SharedDetail
            ],
            synchronize: false,
            logging: false,
        }),
        AuthModule,
        LoginModule,
        DataTransferModule,
        UtilModule,
    ],
    controllers: [AppController],
    providers: [AppService, JwtStrategy],
})
export class AppModule { }
