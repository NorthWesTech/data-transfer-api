import { DataTransferController } from './data-transfer.controller';
import { DataTransferService } from './data-transfer.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from '../entities/user/user';
import { Module } from '@nestjs/common';
import { UserEmail } from '../entities/user/user-email';
import { UserFollower } from '../entities/user/user-follower';
import { UserPhone } from '../entities/user/user-phone';
import { CommonHelper } from 'src/helper/common.helper';
import { UserFile } from '../entities/user/user-file';
import { UserNote } from '../entities/user/user-note';
import { UserSocial } from '../entities/user/user-social';
import { UserContract } from '../entities/user/user-contract';
import { S3Adapter } from 'src/helper/storage/s3-adapter';
import { Employee } from 'src/entities/employee/employee';
import { SocialMedia } from 'src/entities/social-media';
import { ContractLevel } from 'src/entities/contract-level';
import { ContractTemplate } from 'src/entities/contract-template';
import { UserAddress } from '../entities/user/user-address';
import { Project } from 'src/entities/project';
import { MailTemplate } from 'src/entities/mail-template';
import { PdfHelper } from 'src/helper/pdf.helper';
import { SharedDetail } from 'src/entities/shared-detail';
import { TaskReport } from 'src/entities/calendar/task-report';

@Module({
  imports: [
    TypeOrmModule.forFeature([
      User,
      UserFile,
      UserNote,
      UserSocial,
      UserContract,
      UserAddress,
      UserEmail,
      UserFollower,
      UserPhone,
      Employee,
      SocialMedia,
      ContractLevel,
      ContractTemplate,
      MailTemplate,
      Project,
      SharedDetail,
      TaskReport
    ]),
  ],
  providers: [
    DataTransferService,
    CommonHelper,
    PdfHelper,
    S3Adapter,
  ],
  controllers: [
    DataTransferController,
  ],
  exports: [
    DataTransferService,
    CommonHelper,
    PdfHelper,
    S3Adapter,
  ],
})
export class DataTransferModule { }
