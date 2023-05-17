import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('user_contracts')
export class UserContract {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  contractTemplateId: string;

  @Column()
  contractLevelId: string;

  @Column()
  projectId: string;

  @Column()
  type: string;

  @Column()
  userName: string;

  @Column()
  userFullAddress: string;

  @Column()
  userPhone: string;

  @Column()
  userMail: string;

  @Column()
  contractLenght: string;

  @Column()
  contractFee: number;

  @Column()
  contractShares: number;
  
  @Column()
  project: string;

  @Column()
  projectPerson: string;

  @Column()
  projectEmail: string;

  @Column()
  projectName: string;

  @Column()
  projectNumber: string;

  @Column()
  projectAdress: string;

  @Column()
  status: string;

  @Column()
  postingDay: string;

  @Column()
  sendDate: Date;

  @Column()
  sendUpdatedDate: Date;

  @Column()
  signedDate: Date;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  isDeleted: boolean;

  @CreateDateColumn({ default: new Date().toISOString() })
  createdDate: Date;

  @UpdateDateColumn()
  updatedDate: Date;
}
