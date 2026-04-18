import { Module } from '@nestjs/common'
import { TypeOrmModule } from '@nestjs/typeorm'
import { ConfigModule } from '@nestjs/config'
import { ProductsModule } from './products/products.module'
import { AuthModule } from './auth/auth.module'
import { UsersModule } from './users/users.module'
import { CartModule } from './cart/cart.module'
import { OrdersModule } from './orders/orders.module'
import { PaymentModule } from './payment/payment.module'
import { AdminModule } from './admin/admin.module';
import { MailModule } from './mail/mail.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    TypeOrmModule.forRoot({
      type: 'better-sqlite3',
      database: 'noir.db',
      entities: [__dirname + '/**/*.entity{.ts,.js}'],
      synchronize: true,
    }),
    ProductsModule,
    AuthModule,
    UsersModule,
    CartModule,
    OrdersModule,
    PaymentModule,
    AdminModule,
    MailModule,
  ],
})
export class AppModule {}