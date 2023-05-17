import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('user_addresses')
export class UserAddress {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  counrtyCode: string;

  @Column()
  postCode: string;

  @Column()
  city: string;

  @Column()
  state: string;

  @Column()
  detail: string;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  isDeleted: boolean;

  @Column({ default: false })
  isMain: boolean;

  @CreateDateColumn({ default: new Date().toISOString() })
  createdDate: Date;

  @UpdateDateColumn()
  updatedDate: Date;
}
