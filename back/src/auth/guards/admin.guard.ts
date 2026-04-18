import { Injectable, CanActivate, ExecutionContext, ForbiddenException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { UsersService } from '../../users/users.service'

@Injectable()
export class AdminGuard implements CanActivate {
  constructor(
    private jwtService: JwtService,
    private usersService: UsersService,
  ) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest()
    const authHeader = request.headers.authorization
    if (!authHeader) throw new ForbiddenException('No token provided')

    const token = authHeader.split(' ')[1]
    const payload = this.jwtService.verify(token)
    const user = await this.usersService.findById(payload.id)

    if (!user || user.role !== 'admin') {
      throw new ForbiddenException('Admin access required')
    }

    return true
  }
}