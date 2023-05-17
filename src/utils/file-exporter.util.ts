import { Injectable } from '@nestjs/common';
import { FullProperties } from 'xlsx';
import * as XLSX from 'xlsx';

type BookType = 'xlsx' | 'csv' | 'txt';

export interface IExportObject {
    fileName: string,
    fileType: ExportFileType,
    fileData: Buffer
}

export enum ExportFileType {
    XLSX = 'xlsx',
    CSV = 'csv',
    TXT = 'txt'
}

@Injectable()
export class FileExporter {
    public export(
        data: Array<any>,
        fileType: ExportFileType = ExportFileType.XLSX,
        sheetName: string = '',
        title: string = sheetName,
        fullProperties: FullProperties = undefined
    ): IExportObject {

        const workBook = XLSX.utils.book_new();
        const workSheet = XLSX.utils.json_to_sheet(data);

        if (!fullProperties) {
            workBook.Props = {
                Title: title,
                Subject: 'HUH CRM',
                Author: 'HUH',
                CreatedDate: new Date(),
                Language: 'en-GB'
            };
        } else {
            workBook.Props = fullProperties;
        }

        workBook.SheetNames.push(sheetName);
        workBook.Sheets[sheetName] = workSheet;

        const bookType: BookType = fileType.toString() as BookType;

        const buffer = XLSX.write(workBook, { type: 'buffer', bookType: bookType })
     
        // const workBookOut = XLSX.write(workBook, { bookType: bookType, type: 'binary' });

        // const buffer = new ArrayBuffer(workBookOut.length);
        // const view = new Uint8Array(buffer);
        // for (let i = 0; i < workBookOut.length; i++) {
        //     view[i] = workBookOut.charCodeAt(i) & 0xFF;
        // }

        return {
            fileName: sheetName,
            fileType: fileType,
            fileData: buffer
        };
    }
}