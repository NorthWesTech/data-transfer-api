import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm'

@Entity('users')
export class User {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  firstName: string;

  @Column()
  lastName: string;

  @Column()
  email: string;

  @Column()
  password: string;

  @Column()
  mainPhoneNumber: string;

  @Column()
  mainSocialMedia: string;

  @Column()
  mainSocialMediaType: string;

  @Column()
  registrationFlowStatus: string;

  @Column()
  ownerId: string;

  @Column()
  openerId: string;

  @Column()
  closerId: string;

  @Column()
  companyId: string;

  @Column()
  userType: string;

  @Column()
  userLevel: number;

  @Column()
  followerNumber: number;

  @Column()
  engagementRate: number;

  @Column({ default: 'en' })
  languageCode: string;

  @Column()
  contractStatus: string;

  @Column()
  referralCode: string;

  @Column()
  referenceId: string;

  @Column({ default: false })
  isVerified: boolean;

  @Column({ default: false })
  isSpecial: boolean;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  isDeleted: boolean;

  @CreateDateColumn({ default: new Date().toISOString() })
  createdDate: Date;

  @Column()
  updatedDate: Date;

  @Column()
  passwordUpdatedDate: Date;

  @Column()
  profilePicture: string
}
