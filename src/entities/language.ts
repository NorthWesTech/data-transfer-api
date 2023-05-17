import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'
import { ApiProperty } from '@nestjs/swagger';

@Entity('languages')
export class Language {
  @PrimaryGeneratedColumn('uuid')
  @ApiProperty()
  id: string;

  @Column()
  @ApiProperty()
  name: string;

  @Column()
  @ApiProperty()
  code: string;

  @Column()
  @ApiProperty()
  flag: string;

  @Column()
  @ApiProperty()
  rtl: string;

  @Column()
  @ApiProperty()
  orderNumber: number;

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
