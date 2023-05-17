import { CacheModule, Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AuthModule } from 'src/auth/auth.module';
import { Employee } from 'src/entities/employee/employee';
import { EmployeeRole } from 'src/entities/employee/employee-role';
import { Role } from 'src/entities/employee/role';
import { User } from 'src/entities/user/user';
import { LoginController } from './login.controller';
import { LoginService } from './login.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Employee, User, EmployeeRole, Role]), 
    AuthModule, 
    CacheModule.register()
  ],
  providers: [LoginService],
  controllers: [LoginController],
})
export class LoginModule { }
