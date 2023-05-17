
import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('push-notifications')
export class PushNotification {
  @PrimaryGeneratedColumn('uuid')
  @ApiProperty()
  id: string;

  @Column()
  @ApiProperty()
  topic: string;

  @Column()
  @ApiProperty()
  title: string;

  @Column()
  @ApiProperty()
  body: string;

  @Column({ default: true })
  @ApiProperty()
  isActive: boolean;

  @Column({ default: false })
  @ApiProperty()
  isDeleted: boolean;

  @Column({ default: false })
  @ApiProperty()
  isSuccessful: boolean;

  @Column()
  @ApiProperty()
  userId: string;

  @Column()
  @ApiProperty()
  userName: string;

  @CreateDateColumn({ default: new Date().toISOString() })
  @ApiProperty()
  createdDate: Date;

  @Column()
  @ApiProperty()
  createdBy: string;

  @Column()
  @ApiProperty()
  createdByName: string;
}
