import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'
import { ApiProperty } from '@nestjs/swagger'

@Entity('content_tags')
export class ContentTag {
  @PrimaryGeneratedColumn('uuid')
  @ApiProperty()
  id: string;

  @Column()
  @ApiProperty()
  contentId: string;

  @Column()
  @ApiProperty()
  tag: string;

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
