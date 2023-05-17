import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

@Entity('social_medias')
export class SocialMedia {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  name: string;

  @Column()
  code: string;

  @Column()
  logo: string;

  @Column()
  orderNumber: number;

  @Column()
  minFollowerCountForLevelOne: number;

  @Column()
  maxFollowerCountForLevelOne: number;

  @Column()
  minFollowerCountForLevelTwo: number;

  @Column()
  maxFollowerCountForLevelTwo: number;

  @Column()
  minFollowerCountForLevelThree: number;

  @Column()
  minEngagementRate: number;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  isDeleted: boolean;

  @CreateDateColumn({ default: new Date().toISOString() })
  createdDate: Date;

  @UpdateDateColumn()
  updatedDate: Date;
}
