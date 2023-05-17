import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('user_devices')
export class UserDevice {
  @PrimaryGeneratedColumn('uuid')
  @ApiProperty()
  id: string;

  @Column()
  @ApiProperty()
  userId: string;

  @Column()
  @ApiProperty()
  companyId: string;

  @Column()
  @ApiProperty()
  email: string;

  @Column()
  @ApiProperty()
  osVersion: string;

  @Column()
  @ApiProperty()
  osVersionCode: string;

  @Column()
  @ApiProperty()
  screenWith: string;

  @Column()
  @ApiProperty()
  screenHeight: string;

  @Column()
  @ApiProperty()
  deviceId: string;



  // Use pushNotification
  @Column()
  @ApiProperty()
  deviceToken: string;

  @Column()
  @ApiProperty()
  platformType: string;

  @Column()
  @ApiProperty()
  deviceType: string;

  @Column()
  @ApiProperty()
  brandName: string;

  @Column()
  @ApiProperty()
  modelName: string;

  @Column()
  @ApiProperty()
  languageCode: string;

  @Column({ default: true })
  @ApiProperty()
  isActive: boolean;

  @Column({ default: false })
  @ApiProperty()
  isDeleted: boolean;

  @CreateDateColumn({ default: new Date().toISOString() })
  @ApiProperty()
  createdDate: Date;

  @UpdateDateColumn()
  @ApiProperty()
  updatedDate: Date;
}
