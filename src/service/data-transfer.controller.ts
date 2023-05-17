import { Role } from 'src/enums/roles'
import { Logger } from '@nestjs/common'
import { User } from '../entities/user/user'
import { DataTransferService } from './data-transfer.service'
import { RoleGuard } from 'src/auth/guards/role.guard'
import { Roles } from 'src/auth/guards/roles.decorator'
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger'
import { JwtAuthGuard } from 'src/auth/guards/auth.guard'
import { FileInterceptor } from '@nestjs/platform-express'
import { Controller, Get, NotFoundException, Post, Query, Req, UploadedFile, UseGuards, UseInterceptors, } from '@nestjs/common'

@ApiBearerAuth()
@ApiTags('data-transfers')
@Controller('v1/data-transfers')
export class DataTransferController {
  constructor(private readonly dataTransferService: DataTransferService) { }
  private readonly logger = new Logger(DataTransferController.name);

  @Get()
  @UseGuards(JwtAuthGuard, RoleGuard)
  @Roles(Role.Admin, Role.UserList)
  findAll(): Promise<User[]> {
    const data = this.dataTransferService.findAll();

    if (!data) { throw new NotFoundException() }

    return data
  }

  @Post('influencer')
  @UseGuards(JwtAuthGuard, RoleGuard)
  @Roles(Role.Admin)
  @UseInterceptors(FileInterceptor('file'))
  public async influencer(@UploadedFile() file: Express.Multer.File): Promise<any> {
    const data = await this.dataTransferService.readCsv(file);
  }

  @Post('influencerFile')
  @UseGuards(JwtAuthGuard, RoleGuard)
  @Roles(Role.Admin)
  @UseInterceptors(FileInterceptor('file'))
  public async influencerFile(@UploadedFile() file: Express.Multer.File): Promise<any> {
    const data = await this.dataTransferService.readInfluencerFiles(file);
  }

  @Post('influencerComment')
  @UseGuards(JwtAuthGuard, RoleGuard)
  @Roles(Role.Admin)
  @UseInterceptors(FileInterceptor('file'))
  public async influencerComment(@UploadedFile() file: Express.Multer.File): Promise<any> {
    const data = await this.dataTransferService.readInfluencerComment(file);
  }
}
