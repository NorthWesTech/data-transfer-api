import { Column, Entity, PrimaryGeneratedColumn, UpdateDateColumn } from 'typeorm'

@Entity('social_media_verify')
export class SocialMediaVerify {
    @PrimaryGeneratedColumn('uuid')
    id: string

    @Column()
    userId: string

    @Column()
    companyId: string

    @Column()
    socialMediaType: string

    @Column()
    socialMediaUserName: string

    @Column()
    verifyDmCode: string

    @Column()
    referenceId: string

    @Column({ default: true })
    isVerified: boolean
    
    @Column({ default: true })
    isActive: boolean

    @Column({ default: false })
    isDeleted: boolean

    @Column({ default: new Date().toISOString() })
    createdDate: Date

    @UpdateDateColumn()
    updatedDate: Date
}
