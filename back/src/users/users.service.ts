import { Injectable, ConflictException } from '@nestjs/common'
import { InjectRepository } from '@nestjs/typeorm'
import { Repository } from 'typeorm'
import { User } from './user.entity'

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private usersRepository: Repository<User>
  ) {}

  async findByEmail(email: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { email } })
  }

   async findById(id: string): Promise<User | null> {
    return this.usersRepository.findOne({ where: { id } })
  }

  async create(email: string, hashedPassword: string , role: string): Promise<User> {
    const existing = await this.findByEmail(email)
    if (existing) throw new ConflictException('Email already exists')
    const user = this.usersRepository.create({ email, password: hashedPassword, role })
    return this.usersRepository.save(user)
  }

  async findAll(): Promise<User[]> {
    return this.usersRepository.find({
      select: ['id', 'email', 'role']
    })
  }

  async updateRole(id: string, role: string): Promise<User> {
    const user = await this.findById(id)
    if (!user) throw new ConflictException('User not found')
    user.role = role
    return this.usersRepository.save(user)
  }

  async remove(id: string): Promise<void> {
    const user = await this.findById(id)
    if (!user) throw new ConflictException('User not found')
    await this.usersRepository.remove(user)
  }

  async setResetCode(email: string, code: string): Promise<void> {
    const user = await this.findByEmail(email)
    if (!user) throw new ConflictException('User not found')
    user.resetCode = code
    user.resetCodeExpiry = new Date(Date.now() + 10 * 60 * 1000) 
    await this.usersRepository.save(user)
  }

  async verifyResetCode(email: string, code: string): Promise<boolean> {
    const user = await this.findByEmail(email)
    if (!user) return false
    if (user.resetCode !== code) return false
    if (!user.resetCodeExpiry || user.resetCodeExpiry < new Date()) return false
    return true
  }

  async resetPassword(email: string, newPassword: string): Promise<void> {
    const user = await this.findByEmail(email)
    if (!user) throw new ConflictException('User not found')
    user.password = newPassword
    user.resetCode = null!
    user.resetCodeExpiry = null!
    await this.usersRepository.save(user)
  }
}