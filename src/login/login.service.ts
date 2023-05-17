import { CACHE_MANAGER, Inject, Injectable, Logger } from '@nestjs/common';
import { Cache } from 'cache-manager';
import { InjectRepository } from '@nestjs/typeorm';
import { Employee } from 'src/entities/employee/employee';
import { EmployeeRole } from 'src/entities/employee/employee-role';
import { Role } from 'src/entities/employee/role';
import { User } from 'src/entities/user/user';
import { Repository } from 'typeorm';

@Injectable()
export class LoginService {
  private readonly logger = new Logger(LoginService.name);

  constructor(
    @Inject(CACHE_MANAGER) private readonly cacheManager: Cache,
    @InjectRepository(Employee)
    private readonly employeeRepository: Repository<Employee>,

    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(EmployeeRole)
    private readonly employeeRoleRepository: Repository<EmployeeRole>,

    @InjectRepository(Role)
    private readonly roleRepository: Repository<Role>,
  ) { }

  async findEmployeeAsync(email: string): Promise<Employee> {
    return await this.employeeRepository.findOne({ where: { email: email } });
  }

  async updateEmployeePassword(employee: Employee, skipDateUpdates: boolean = false) {
    if (!skipDateUpdates) {
      employee.passwordUpdatedDate = new Date();
    }
    await this.employeeRepository.update(employee.id, {
      password: employee.password,
      passwordUpdatedDate: employee.passwordUpdatedDate,
    });

    this.logger.log(`Employee ${employee.id} password updated`);
  }

  async getEmployeeRoles(id: string): Promise<Array<string>> {
    const employeeRoles = await this.employeeRoleRepository.find({
      where: {
        employeeId: id,
        isActive: true,
        isDeleted: false,
      },
    });

    const roles = await this.getAllRole();
    const employeeRoleIds = employeeRoles.map((x) => x.roleId);
    const roleNames = roles.filter((x) => employeeRoleIds.includes(x.id)).map((p) => p.name);
    return roleNames; // ['admin', 'employee', 'content.query'];
  }

  private async getAllRole(): Promise<Role[]> {
    let roles = (await this.cacheManager.get('roles')) as Role[];

    if (!roles) {
      roles = await this.roleRepository.find({ where: { isActive: true } });
      this.logger.log('roleReloded');
      await this.cacheManager.set('roles', roles, { ttl: 600 });
    }

    return roles;
  }

  async findUserAsync(email: string): Promise<User> {
    return await this.userRepository.findOne({ where: { email: email } });
  }
}
