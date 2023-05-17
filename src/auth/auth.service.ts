import { PasswordVerifyState } from 'src/enums/password-verify-state'
import { Employee } from 'src/entities/employee/employee'
import { Injectable } from '@nestjs/common'
import * as bcrypt from 'bcrypt'

@Injectable()
export class AuthService {

    async verifyPasswordAsync(employee: Employee, password: string): Promise<PasswordVerifyState> {

        if (employee.password == password) {
            return PasswordVerifyState.ReHashRequired;
        }

        const result = await bcrypt.compare(password, employee.password);
        if (result) {
            // if password algorithm changed password should recalculate
            // PasswordVerifyState.ReHashRequired

            return PasswordVerifyState.Verified;
        } else {
            return PasswordVerifyState.NotVerified;
        }
    }

    async reHashAsync(employee: Employee, password: string): Promise<Employee>{
        const hashedPassword = await bcrypt.hash(password, 10);
        employee.password = hashedPassword;

        return employee;
    }
}