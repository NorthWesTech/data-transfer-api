import { Column, CreateDateColumn, Entity, PrimaryGeneratedColumn } from 'typeorm'
import { ApiProperty } from '@nestjs/swagger'

@Entity('shared_details')
export class SharedDetail {
    @PrimaryGeneratedColumn('uuid')
    @ApiProperty()
    id: string

    @Column()
    @ApiProperty()
    userId: string

    @Column()
    @ApiProperty()
    userContractId: string

    @Column()
    @ApiProperty()
    sharedType: string

    @Column()
    @ApiProperty()
    whichQuarter: number

    @Column()
    @ApiProperty()
    paid: number

    @Column()
    @ApiProperty()
    registrationCode: string

    @Column({ default: true })
    @ApiProperty()
    isPaid: boolean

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

    @Column()
    @ApiProperty()
    updatedDate: Date

    @Column()
    @ApiProperty()
    updatedBy: string
}
