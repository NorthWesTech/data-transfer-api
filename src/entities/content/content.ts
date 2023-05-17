import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'
import { ApiProperty } from '@nestjs/swagger'

@Entity('contents')
export class Content {
  @PrimaryGeneratedColumn('uuid')
  @ApiProperty()
  id: string;

  @Column()
  @ApiProperty()
  mediaType: string;

  @Column()
  @ApiProperty()
  mediaUrl: string;

  @Column()
  @ApiProperty()
  isOrganic: boolean;

  @Column()
  @ApiProperty()
  isPrivate: boolean;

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

  @Column()
  @ApiProperty()
  createdBy: string;

  @Column()
  @ApiProperty()
  status: string;

  @Column()
  @ApiProperty()
  projectId: string;
}
