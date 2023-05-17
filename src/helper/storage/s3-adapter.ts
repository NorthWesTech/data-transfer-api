import { Injectable, Logger } from '@nestjs/common';
import * as AWS from 'aws-sdk';
import * as dotenv from 'dotenv';
import { file } from 'googleapis/build/src/apis/file';

dotenv.config();

@Injectable()
export class S3Adapter {
  private readonly logger = new Logger(S3Adapter.name);

  private s3: AWS.S3;

  constructor() {
    this.s3 = new AWS.S3({
      accessKeyId: process.env.AWS_S3_ACCESS_KEY,
      secretAccessKey: process.env.AWS_S3_KEY_SECRET,
    });
  }

  public async uploadFile(fileId: string, bucketName: string, file) {
    const { originalname } = file;

    return await this.s3Upload(fileId, file.buffer, bucketName, originalname, file.mimetype);
  }

  public async s3BufferUpload(bucketName: string, dataBuffer: Buffer, fileNameSlugified: string) {
    try {
      const s3Response = await this.s3.upload({ Bucket: bucketName, Body: dataBuffer, Key: `${fileNameSlugified}` }).promise();
      this.logger.log(`S3 Response ,${s3Response.Bucket} ${s3Response.Location}`);

      return s3Response;
    } catch (e) {
      this.logger.error('S3 Error', e);
      return null;
    }
  }

  private async s3Upload(fileId: string, file, bucket, name, mimetype) {
    const prefix = fileId.substring(0, 3);
    const params = {
      Bucket: bucket,
      Key: `${prefix}/${fileId}-${String(name)}`,
      Body: file,
      // ACL: 'public-read',
      ContentType: mimetype,
      ContentDisposition: 'inline',
      CreateBucketConfiguration: {
        LocationConstraint: 'eu-west-2',
      },
    };

    try {
      const s3Response = await this.s3.upload(params).promise();
      this.logger.log(`S3 Response ,${s3Response.Bucket} ${s3Response.Location}`);

      return s3Response;
    } catch (e) {
      this.logger.error('S3 Error', e);
      return null;
    }
  }

  public async s3Read(fileName: string, bucket) {
    try {
      const s3Response = await this.s3.getObject({
        Bucket: bucket,
        Key: fileName,
        ResponseContentType: 'application/pdf'
      }).promise()
      
      this.logger.log(`S3 Response ,${s3Response.$response}`);

      return s3Response;
    } catch (e) {
      this.logger.error('S3 Error', e);
      return null;
    }
  }
}
