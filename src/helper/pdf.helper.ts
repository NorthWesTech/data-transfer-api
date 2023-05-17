import * as fs from 'fs'
import * as pdfcrowd from 'pdfcrowd'
import { Response } from 'express'
import { CreatePdfModel } from './models/create-pdf.model'



export class PdfHelper {

  private readonly footerHtmlLanistar = `
<link href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;600&amp;display=swap" rel="stylesheet" />
<footer style="border-top: 2px solid #00b2e2; font-family:'Poppins', sans-serif; padding:0 60px">
  <div>
    <table style="width:100%;">
    <tbody>
      <tr>
        <td style="width:15%"><img width="120" src="https://assets.dev.lanistar.app/inf-admin/templateimages/logo-black.png" /></td>
        <td style="width:60%; text-align:center; vertical-align: bottom;">
          <p style="margin:0; line-height:1; font-size:14px; font-family:'Poppins', sans-serif;">Sovereign House, 361 King St,</p>
          <p style="margin:0; line-height:1; font-size:14px; font-family:'Poppins', sans-serif;">Hammersmith, London W6 9NA</p>
        </td>
        <td style="width:25%; vertical-align: bottom;">
          <p style="margin:0; line-height:1; font-size:14px; font-family:'Poppins', sans-serif;"><strong>contracts@lanistar.com</strong></p>
          <p style="margin:0; line-height:1; font-size:14px; font-family:'Poppins', sans-serif;"><strong>www.lanistar.com</strong></p>
        </td>
      </tr>
    </tbody>
    </table>
  </div>
</footer>`



  async createPdf(html: string, fileName: string): Promise<CreatePdfModel> {
    if (!fs.existsSync('/tmp')) {
      fs.mkdirSync('/tmp')
    }

    const fileNameSlugified = this.slugify(fileName)
    const filePath = `${'/tmp'}/${fileNameSlugified}.pdf`

    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath)
    }

    const client = this.getHtmlToPdfClient()

    return new Promise<CreatePdfModel>(async (resolve, reject) => {
      const callbacks = pdfcrowd.saveToFile(filePath)

      callbacks.error = (errMessage, statusCode) => {
        reject(`Pdfcrowd Error: ${statusCode ? `${statusCode} - ${errMessage}` : errMessage}`)
      }

      callbacks.end = () => {
        const createdPdfFile = new CreatePdfModel()
        createdPdfFile.filePath = filePath
        createdPdfFile.fileName = `${fileNameSlugified}.pdf`

        resolve(createdPdfFile)
      }

      client.convertString(html, callbacks)
    })
  }

  sendPdfInHttpResponse(html: string, fileName: string, res: Response) {
    const client = this.getHtmlToPdfClient()

    const fileNameSlugified = `${this.slugify(fileName)}.pdf`

    const callbacks = pdfcrowd.sendPdfInHttpResponse(res, fileNameSlugified)

    callbacks.error = (errMessage, statusCode) => {
      throw new Error(`Pdfcrowd Error: ${statusCode ? `${statusCode} - ${errMessage}` : errMessage}`)
    }

    client.convertString(html, callbacks)
  }

  slugify(text: string) {
    return text
      .toString()
      .toLowerCase()
      .replace(/\s+/g, '-')
      .replace(/[^\w\-]+/g, '')
      .replace(/\-\-+/g, '-')
      .replace(/^-+/, '')
      .replace(/-+$/, '')
  }

  getHtmlToPdfClient() {
    const client = new pdfcrowd.HtmlToPdfClient(process.env.PDFCROWD_USER, process.env.PDFCROWD_API_KEY)
    client.setFooterHeight('90px')
    client.setFooterHtml(this.footerHtmlLanistar)
    client.setNoMargins(true)
    client.setPageNumberingOffset(1)

    return client
  }

}


