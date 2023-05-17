import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm';
import { ApiProperty } from '@nestjs/swagger';

@Entity('app_versions')
export class AppVersion {
  @PrimaryGeneratedColumn('uuid')
  @ApiProperty()
  id: string;

  @Column()
  @ApiProperty()
  companyId: string;

  @Column()
  @ApiProperty()
  version: string;

  @Column()
  @ApiProperty()
  code: number;

  @Column()
  @ApiProperty()
  platformType: string;

  @Column()
  @ApiProperty()
  marketUrl: string;

  @Column({ default: false })
  @ApiProperty()
  isMajor: boolean;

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
