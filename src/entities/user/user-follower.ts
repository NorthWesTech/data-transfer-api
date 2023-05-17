import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';

@Entity('user_followers')
export class UserFollower {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  userId: string;

  @Column()
  socialMediaId: string;

  @Column()
  followerNumber: number;

  @Column({ default: true })
  isActive: boolean;

  @Column({ default: false })
  isDeleted: boolean;

  @CreateDateColumn({ default: new Date().toISOString() })
  createdDate: Date;

  @UpdateDateColumn()
  updatedDate: Date;
}
