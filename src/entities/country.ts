import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

@Entity('countries')
export class Country {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  topLevelDomain: string;

  @Column()
  alpha2Code: string;

  @Column()
  alpha3Code: string;

  @Column()
  callingCodes: string;

  @Column()
  capital: string;

  @Column()
  region: string;

  @Column()
  demonym: string;

  @Column()
  timezones: string;

  @Column()
  nativeName: string;

  @Column()
  numericCode: number;

  @Column()
  currencies: string;

  @Column()
  languages: string;

  @Column()
  flag: string;

  @Column()
  orderNumber: number;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  isDeleted: boolean;

  @CreateDateColumn({ default: new Date().toISOString() })
  createdDate: Date;

  @UpdateDateColumn()
  updatedDate: Date;
}
