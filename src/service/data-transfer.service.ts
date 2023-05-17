import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common'
import { Repository } from 'typeorm'
import { CommonHelper } from 'src/helper/common.helper'
import { InjectRepository } from '@nestjs/typeorm'
import { User } from '../entities/user/user'
import { Employee } from 'src/entities/employee/employee'
import * as csvtojson from 'csvtojson'
import { InfluencerTransferModel } from 'src/models/read/influencer.model'
import { SocialMediaType } from 'src/enums/social-media-type'
import { ContractStatus } from 'src/enums/contract-status'
import { InfluencerFileTransferModel } from 'src/models/read/influencer-file.model'
import { UserFile } from 'src/entities/user/user-file'
import { UserAddress } from 'src/entities/user/user-address'
import { UserNote } from 'src/entities/user/user-note'
import { UserType } from 'src/enums/user-type'
import { UserFileType } from 'src/enums/user-file-type'
import { InfluencerCommentTransferModel } from 'src/models/read/influencer-comments.model'

@Injectable()
export class DataTransferService {
    constructor(
        @InjectRepository(User)
        private readonly userRepository: Repository<User>,
        private readonly commonHelper: CommonHelper,
        @InjectRepository(UserAddress)
        private readonly userAddressRepository: Repository<UserAddress>,
        @InjectRepository(UserFile)
        private readonly userFileRepository: Repository<UserFile>,
        @InjectRepository(UserNote)
        private readonly userNoteRepository: Repository<UserNote>,
        @InjectRepository(Employee)
        private readonly employeeRepository: Repository<Employee>
    ) { }
    private readonly logger = new Logger(DataTransferService.name)
    private readonly companyId = process.env.COMPANY_ID

    async findAll(): Promise<User[]> {
        try { return await this.userRepository.find({ where: { companyId: this.companyId, isActive: true, isDeleted: false } }) }
        catch (ex) {
            this.logger.error(ex)
            throw new InternalServerErrorException()
        }
    }

    async readCsv(file: Express.Multer.File): Promise<any> {
        const csvFile = await csvtojson().fromString(file.buffer.toString()) as InfluencerTransferModel[]

        for (const c of csvFile) {
            const user = await this.userRepository.save({
                firstName: c.firstName,
                lastName: c.lastName,
                email: c.email,
                mainPhoneNumber: c.phoneNumber,
                mainSocialMedia: c.instagram,
                mainSocialMediaType: SocialMediaType.Instagram,
                followerNumber: c.instagram_followers,
                userType: c.influencerType == 1 ? UserType.Influencer : UserType.Agency,
                languageCode: c.languageSpoken,
                contractStatus: ContractStatus.Signed,
                companyId: this.companyId,
                referralCode: c.referralCode,
                isSpecial: c.special_account,
                isVerified: false,
                isActive: true,
                isDeleted: false,
                createdDate: new Date(),
            }, { reload: true });


            const userAddress = await this.userAddressRepository.save({
                userId: user.id,
                counrtyCode: c.countrycode,
                city: c.city,
                detail: c.address1,
                isMain: true,
                postCode: c.postcode
            })

            const userNote = await this.userNoteRepository.save({
                userId: user.id,
                noteType: 'oldCrm',
                title: 'Old CRM',
                description: c.brief
            })
        }

        return 'user'
    }

    async readInfluencerFiles(file: Express.Multer.File): Promise<any> {
        const csvFile = await csvtojson().fromString(file.buffer.toString()) as InfluencerFileTransferModel[]
        const userList = await this.userRepository.find()
        const userEmailList = userList.map((x) => { return { email: x.email, id: x.id } })
        
        csvFile.forEach((c) => {
            const userFile = this.userFileRepository.save({
                userId: userEmailList.filter((x) => x.email == c.email)[0].id,
                fileName: c.fileName,
                fileUrl: c.fileUrl,
                fileType: UserFileType.Contract
            }, { reload: true });
        })

        return csvFile
    }

    async readInfluencerComment(file: Express.Multer.File): Promise<any> {
        const csvFile = await csvtojson().fromString(file.buffer.toString()) as InfluencerCommentTransferModel[]
        const userList = await this.userRepository.find();
        const userEmailList = userList.map((x) => { return { email: x.email, id: x.id } })

        csvFile.forEach((c) => {
            const userFile = this.userNoteRepository.save({
                userId: userEmailList.filter((x) => x.email == c.email)[0].id,
                noteType: 'oldCrm',
                title: 'Old CRM',
                description: c.comment
            }, { reload: true });
        })

        return csvFile
    }
}