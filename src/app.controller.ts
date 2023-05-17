import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { Logger } from '@nestjs/common';
import { ApiTags } from '@nestjs/swagger';

@ApiTags('default')
@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}
  private readonly logger = new Logger(AppController.name);

  // @Get()
  // getHello(): string {
  //   this.logger.log('log','context');
  //   this.logger.error('error','context');
  //   this.logger.warn('warn','context');
  //   return this.appService.getHello();
  // }
}
