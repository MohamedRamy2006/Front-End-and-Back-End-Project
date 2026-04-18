import { Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { AdminController } from './admin.controller'
import { UsersModule } from '../users/users.module'
import { ProductsModule } from '../products/products.module'
import { OrdersModule } from '../orders/orders.module'
import { AuthModule } from '../auth/auth.module'

@Module({
  imports: [
    UsersModule,
    ProductsModule,
    OrdersModule,
    AuthModule,
    JwtModule.register({
      secret: process.env.JWT_SECRET || 'your-secret-key',
      signOptions: { expiresIn: '7d' },
    }),
  ],
  controllers: [AdminController],
})
export class AdminModule {}