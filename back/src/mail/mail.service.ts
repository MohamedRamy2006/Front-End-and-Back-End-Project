import { Injectable } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import * as nodemailer from 'nodemailer'

@Injectable()
export class MailService {
  private transporter: nodemailer.Transporter

  constructor(private configService: ConfigService) {
    this.transporter = nodemailer.createTransport({
      service: 'gmail',
      auth: {
        user: this.configService.get<string>('MAIL_USER'),
        pass: this.configService.get<string>('MAIL_PASS'),
      },
    }) 
  }

   async sendVerificationCode(email: string, code: string): Promise<void> {
    await this.transporter.sendMail({
      from: `"Noir Store" <${this.configService.get('MAIL_USER')}>`,
      to: email,
      subject: 'Password Reset Code',
      html: `
        <div style="font-family: sans-serif; max-width: 400px; margin: 0 auto; padding: 40px; background: #0a0a0a; color: #ffffff;">
          <h1 style="font-size: 24px; letter-spacing: 8px; text-transform: uppercase; margin-bottom: 32px;">NOIR</h1>
          <p style="color: #6b7280; font-size: 14px; margin-bottom: 24px;">You requested a password reset. Use the code below:</p>
          <div style="background: #1f2937; border: 1px solid #374151; padding: 24px; text-align: center; margin-bottom: 24px;">
            <h2 style="font-size: 36px; letter-spacing: 16px; font-weight: bold; color: #ffffff;">${code}</h2>
          </div>
          <p style="color: #6b7280; font-size: 12px;">This code expires in 10 minutes. If you didn't request this, ignore this email.</p>
        </div>
      `,
    })
  }
}