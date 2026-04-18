import { Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { UsersService } from '../users/users.service'
import { MailService } from '../mail/mail.service'
import { RegisterDto } from './dto/register.dto'
import { LoginDto } from './dto/login.dto'
import * as bcrypt from 'bcryptjs'

@Injectable()
export class AuthService {
  constructor(
    private usersService: UsersService,
    private jwtService: JwtService,
    private mailService: MailService,
  ) {}

  async register(registerDto: RegisterDto) {
    const hashedPassword = await bcrypt.hash(registerDto.password, 10)
    const user = await this.usersService.create(registerDto.email, hashedPassword , registerDto.role)
    const token = this.jwtService.sign({ id: user.id, email: user.email, role: user.role })
    return { token, user: { id: user.id, email: user.email, role: user.role } }
  }

  async login(loginDto: LoginDto) {
    const user = await this.usersService.findByEmail(loginDto.email)
    if (!user) throw new UnauthorizedException('Invalid credentials')

    const isMatch = await bcrypt.compare(loginDto.password, user.password)
    if (!isMatch) throw new UnauthorizedException('Invalid credentials')

    const token = this.jwtService.sign({ id: user.id, email: user.email, role: user.role })
    return { token, user: { id: user.id, email: user.email, role: user.role } }
  }

  async forgotPassword(email: string): Promise<void> {
    const user = await this.usersService.findByEmail(email)
    if (!user) throw new UnauthorizedException('User not found')

    const code = Math.floor(100000 + Math.random() * 900000).toString()
    await this.usersService.setResetCode(email, code)
    await this.mailService.sendVerificationCode(email, code)
  }

  async verifycode(email: string, code: string): Promise<boolean> {
    return this.usersService.verifyResetCode(email, code)
  }

  async resetPassword(email: string,code: string, newPassword: string): Promise<void> {
    const isValid = await this.usersService.verifyResetCode(email, code)
    if (!isValid) throw new UnauthorizedException('Invalid or expired code')
    const hashedPassword = await bcrypt.hash(newPassword, 10)
    await this.usersService.resetPassword(email, hashedPassword)
  }
}