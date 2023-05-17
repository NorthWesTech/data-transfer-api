import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'
import { ApiProperty } from '@nestjs/swagger'

@Entity('companies')
export class Company {
    @PrimaryGeneratedColumn('uuid')
    @ApiProperty()
    id: string

    @Column()
    @ApiProperty()
    name: string

    @Column()
    @ApiProperty()
    description: string

    @Column()
    @ApiProperty()
    title: string

    @Column()
    @ApiProperty()
    number: string

    @Column()
    @ApiProperty()
    address: string

    @Column()
    @ApiProperty()
    person: string

    @Column()
    @ApiProperty()
    email: string

    @Column()
    @ApiProperty()
    logoUrl: string

    @Column()
    @ApiProperty()
    establishedDate: Date

    @Column({ default: true })
    @ApiProperty()
    isActive: boolean

    @Column({ default: false })
    @ApiProperty()
    isDeleted: boolean

    @CreateDateColumn({ default: new Date().toISOString() })
    @ApiProperty()
    createdDate: Date

    @Column()
    @ApiProperty()
    createdBy: string

    @UpdateDateColumn()
    @ApiProperty()
    updatedDate: Date

    @Column()
    @ApiProperty()
    updatedBy: string
}
