import { Module } from '@nestjs/common';
import { FileExporter } from './file-exporter.util';

@Module({
  imports: [],
  providers: [FileExporter],
  controllers: [],
  exports: [FileExporter]
})
export class UtilModule {}
