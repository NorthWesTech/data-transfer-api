import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'

@Entity('employee_roles')
export class EmployeeRole {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  employeeId: string;

  @Column()
  roleId: string;

  @Column()
  roleTitle: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  isDeleted: boolean;

  @Column({ default: new Date().toISOString() })
  createdDate: Date;

  @Column()
  updatedDate: Date;
}
