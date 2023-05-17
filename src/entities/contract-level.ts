import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

@Entity('contract_levels')
export class ContractLevel {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  description: string;

  @Column()
  year: string;

  @Column()
  level: string;

  @Column()
  firstValue: number;

  @Column()
  secondValue: number;

  @Column()
  thirdValue: number;

  @Column()
  firstTitle: string;

  @Column()
  secondTitle: string;

  @Column()
  thirdTitle: string;

  @Column()
  currencyType: string;

  @Column()
  languageCode: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  isDeleted: boolean;

  @CreateDateColumn({ default: new Date().toISOString() })
  createdDate: Date;

  @UpdateDateColumn()
  updatedDate: Date;

  @Column()
  projectId: string;
}