import { Column, Entity, PrimaryGeneratedColumn } from 'typeorm'

@Entity('employees')
export class Employee {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column({ unique: true })
  email: string;

  @Column()
  password: string;

  @Column()
  address: string;

  @Column()
  type: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  isDeleted: boolean;

  @Column({ default: new Date().toISOString() })
  createdDate: Date;

  @Column()
  updatedDate: Date;

  @Column()
  passwordUpdatedDate: Date;
}
